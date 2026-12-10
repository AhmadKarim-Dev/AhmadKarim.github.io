---
title: Predicting custom movement modes in the CMC
description: Why a dash that works offline rubber-bands online, and how routing the request through the saved move fixes it.
kind: research
tags: [cmc, networking]
# date: 2026-12-20
series: Multiplayer movement
seriesOrder: 1
system: predicted-movement-modes
draft: true
---

## The problem

A custom movement mode usually starts as a flag set from input or an ability. In a single-player test it feels perfect. Online, the owning client enters the mode a frame or more before the server hears about it, the two simulations disagree, and the server snaps the character back.

## How the CMC predicts

The Character Movement Component records every client tick as a saved move, simulates it locally right away, and sends it to the server. The server runs the same move and compares the result. If the client kept anything that changes movement outside that move, the server can't reproduce it.

```mermaid
sequenceDiagram
    participant C as Owning client
    participant S as Server
    C->>C: Simulate move (with mode request)
    C->>S: Send saved move
    S->>S: Replay the same move
    S-->>C: Ack, or correction if results differ
```

> **Rule of thumb:** if it changes how the character moves, it goes through the saved move, never through a separate RPC.

## Put the request in the move

The classic route is a compressed flag. The client packs the request into the move, and the server and replays unpack it before simulating.

```cpp
// Client: pack the request into the saved move
uint8 FSavedMove_Custom::GetCompressedFlags() const
{
    uint8 Result = Super::GetCompressedFlags();
    if (bWantsCustomMode)
    {
        Result |= FLAG_Custom_0;
    }
    return Result;
}

// Server and replays: unpack it before simulating
void UCustomMovementComponent::UpdateFromCompressedFlags(uint8 Flags)
{
    Super::UpdateFromCompressedFlags(Flags);
    bWantsCustomMode = (Flags & FSavedMove_Character::FLAG_Custom_0) != 0;
}
```

Flags run out fast. For more data, extend the move data the CMC sends with each move instead. A later article in this series covers that.

## Checklist

- [x] The request is stored on the saved move and copied in `SetMoveFor`.
- [x] `CanCombineWith` refuses to merge moves whose requests differ.
- [x] The mode switch happens inside the movement update, not in input code.
