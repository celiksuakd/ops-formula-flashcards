# Ops Formula Flashcards

Phone-friendly flashcards for the PoliMi Operations Management exam: queueing, yield management and lean (VSM) formulas.

**Study it:** https://celiksuakd.github.io/ops-formula-flashcards/

## Three modes

- **Flashcards**: tap to flip. "Again" puts the card back a few places later; "Got it" removes it from the round. Cards you miss are saved, so you can study "missed only".
- **Pick formula**: choose the right formula out of 4. The wrong options are the classic exam mistakes (×A instead of ÷A, Lq = λ·Ws, (1 − ρ2) instead of (1 − σ2), weekly instead of daily demand…).
- **Numbers**: fresh numbers every time (M/M/1, M/M/2, Little, priority queues, protection level, σ from a percentile, z lookup, takt, Available test, EPE, buffer sizing, operators, inventory days), with the worked solution after you answer.

Filter by deck: Queueing · Yield · Lean · All. Progress is stored in your browser. After the first visit it works offline, and you can add it to your Home Screen.

## Sources and conventions

- Queueing: my queueing cheat sheet (M/M/1, M/M/s, M/M/2, priority queues, networks) plus M/G/1 from the course table.
- Yield: my yield formula sheet (Cu/Co, protection level, overbooking, EMSR, differential costs). The z table uses the nearest value, no interpolation.
- Lean: the conventions from the course VSM solutions. Takt is per stage, Available = C/T ÷ A ≤ TT, EPE = Ts_std ÷ (Ta − Tp_std − Tp_cus − Ts_cus), internal supermarket = 1.5·EPE·D, FG supermarket = 2·EPE·D, RM = 2·D·interarrival, FIFO = 1.5·D.

A single static `index.html` with no build step.
