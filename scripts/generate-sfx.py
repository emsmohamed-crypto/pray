"""Génère quatre SFX originaux doux pour Petit Pas vers la Prière.
Aucun échantillon tiers, aucune licence externe requise.
"""
import math, struct, wave
from pathlib import Path
RATE = 44100
OUT = Path(__file__).resolve().parents[1] / 'assets/audio/sfx'
OUT.mkdir(parents=True, exist_ok=True)

def env(x: float) -> float:
    # attaque courte, décroissance douce
    return min(1.0, x * 18.0) * max(0.0, 1.0 - x) ** 2.1

def tone(t, start, duration, freq, amp, harmonic=0.18):
    if not (start <= t < start + duration):
        return 0.0
    x = (t - start) / duration
    phase = 2 * math.pi * freq * (t - start)
    return amp * env(x) * (math.sin(phase) + harmonic * math.sin(2 * phase)) / (1 + harmonic)

def render(name, events, total):
    frames = bytearray()
    for i in range(int(total * RATE)):
        t = i / RATE
        value = sum(tone(t, *event) for event in events)
        value = max(-0.88, min(0.88, value))
        frames.extend(struct.pack('<h', int(value * 32767)))
    with wave.open(str(OUT / name), 'wb') as f:
        f.setnchannels(1)
        f.setsampwidth(2)
        f.setframerate(RATE)
        f.writeframes(frames)

# Bip doux / interaction
render('click.wav', [
    (0.00, 0.11, 660.00, 0.16, 0.10),
], 0.15)

# Réussite : petit carillon montant
render('correct.wav', [
    (0.00, 0.20, 523.25, 0.16, 0.14),
    (0.12, 0.24, 659.25, 0.16, 0.14),
    (0.26, 0.30, 783.99, 0.15, 0.12),
], 0.66)

# Erreur neutre : deux notes descendantes, sans son agressif
render('wrong.wav', [
    (0.00, 0.22, 349.23, 0.11, 0.08),
    (0.18, 0.28, 293.66, 0.10, 0.08),
], 0.56)

# Fin de module : mini-fanfare douce
render('complete.wav', [
    (0.00, 0.22, 523.25, 0.15, 0.12),
    (0.15, 0.24, 659.25, 0.15, 0.12),
    (0.31, 0.28, 783.99, 0.14, 0.12),
    (0.50, 0.42, 1046.50, 0.13, 0.10),
], 1.04)
