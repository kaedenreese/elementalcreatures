<!DOCTYPE html>
<html lang="en">
<head>
    <!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-D8RG3GD13L"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-D8RG3GD13L');
</script>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content="An easy-to-learn trading card game that pits decks of creatures against each other to boost their power to victory." />
    <title>Creature Challenge | {{ config('app.name') }} - {{ config('app.tag') }}</title>
    <link rel="icon" href="/favicon.png" type="image/x-icon">
    @vite(['resources/css/challenge.css'])
    @vite(['resources/js/guess.js'])
</head>
<body>
    <nav>
        <a href="{{ route('home') }}">Back to Site</a>
    </nav>
    <h1>Elemental Creatures Card Challenge</h1>
    <div class="gradient-bar"></div>
    <h2 class="puzzle-header">Card Challenge #1</h2>
    <div class="card-wrapper">
        <img src="{{ asset('images/cards/back.webp') }}" alt="Secret Card" class="card" id="card">
    </div>

    <div id="hint_area">
        <div class="hint" id="hint_one"></div>
        <div class="hint" id="hint_two">Reveal Next Hint?</div>
        <div class="hint" id="hint_three">Reveal Next Hint?</div>
        <div class="hint" id="hint_four">Reveal Next Hint?</div>
        <div id="guesses_tally">Guesses: 0</div>
    </div>

    <div style="position: relative;" id="search_area">
        <div class="box-wrapper">
            <input type="textbox" class="search-box" placeholder="Wait a moment..." id="search" name="search" disabled>
            <div class="results" id="results">
            </div>
            <div>
                <button name="guess" id="guess" disabled>Guess</button>
            </div>
        </div>
    </div>
</body>