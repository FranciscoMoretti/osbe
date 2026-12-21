# Stoic

A standalone static page for a short pause. Serve this folder with
`python3 -m http.server 8080`, then preview `http://localhost:8080/` in
OSBE Site Blocker. Deploy the folder as static files with framing allowed.

Sixty original passages on rest, attention, kindness and connection alternate with twelve classic readings. The classic readings draw on George Long’s translation of Marcus Aurelius’
[Meditations](https://classics.mit.edu/Antoninus/meditations.html) and
Elizabeth Carter’s translation of Epictetus’
[Enchiridion](https://classics.mit.edu/Epictetus/epicench.html).
The nine imagined landscapes were generated with OpenAI image generation.

Each new quote changes the landscape. The last quote and landscape indices
are stored locally when available to avoid repeats on reload. Stoic sends
no completion messages. Use the extension toolbar to manage blocking.
