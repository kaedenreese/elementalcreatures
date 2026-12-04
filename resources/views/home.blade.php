@push('css')
@endpush

@push('js')
@endpush

<x-head>
    <x-slot:title>
        {{ config('app.name') }} - {{ config('app.tag') }}
    </x-slot>
</x-head>
<body>

@include('components.header')
<ul class="lights">
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
</ul>
            @include('components.socials')

<main>
        <div id="index_wrapper">
            <div class="grid-3">
                <img src="/images/cards/sets/2/promos/holiday_054.webp" class="img-fit" alt="Happy Holidays from Elemental Creatures">
                <!--<img src="/images/cards/sets/2/fullsize/{{ $cards[0] }}.webp" class="img-fit" alt="Elemental Creature">-->
                <img id="alpha_logo" src="images/alpha_creatures.webp" alt="Elemental Creatures Alpha Evolved" class="img-fit">
                <!--<img src="/images/cards/sets/2/fullsize/{{ $cards[1] }}.webp" class="img-fit" alt="Elemental Creature">-->
                <img src="/images/cards/sets/2/promos/holiday_099.webp" class="img-fit" alt="Happy Holidays from Elemental Creatures">
            </div>
            <div>
                <div class="nav-button buy-now-button"><a href="{{ route('retailers') }}" target="_blank">Available Now!</a></div>
            </div>
        </div>
    </main>

@include('components.footer')
</body>