@push('css')
    @vite(['resources/css/app.css'])
    @vite(['resources/css/admin.css'])
@endpush

@include('components.head')

<body>
@include('components.admin.nav')
    <main>
        <div id="wrapper">
            <div class="session-message">{{ session('message') ?? '' }}</div>
            <h1>Rulings</h1>
            <div><a href="{{ route('admin.rulings.create') }}" class="site-create-button">Create New Ruling</a></div>
            @if(sizeof($rulings) == 0)
                <p>There are no rulings to show yet</p>
            @endif
            @foreach ($rulings as $ruling)
                <p><span class="cardset_label">{{ $ruling->card['name'] }} ({{ $ruling->card->card_set->name }})</span> {{ $ruling->updated_at }} UTC <a href="{{ route('admin.rulings.edit', ['ruling' => $ruling->id])  }}">Edit</a></p>
            @endforeach
        </div>
    </main>
</body>