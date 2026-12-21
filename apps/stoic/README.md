# Stoic

A standalone static page for a short pause. Serve this folder with
`python3 -m http.server 8080`, then preview `http://localhost:8080/` in
OSBE Site Blocker. Deploy the folder as static files with framing allowed.

The 72 readings are original English paraphrases of Stoic texts, with 24 from
each author. They are marked as adaptations on screen. References follow
Marcus Aurelius’ [Meditations](https://en.wikisource.org/wiki/The_Meditations_of_the_Emperor_Marcus_Antoninus)
by book and section, Epictetus’ [Enchiridion](https://classics.mit.edu/Epictetus/epicench.html)
by chapter, and Seneca’s [Moral Letters to Lucilius](https://en.wikisource.org/wiki/Moral_letters_to_Lucilius)
by letter number.

The nine imagined landscapes were generated with OpenAI image generation.

Each new quote changes the landscape. The last quote and landscape indices
are stored locally when available to avoid repeats on reload. Stoic sends
no completion messages. Use the extension toolbar to manage blocking.
