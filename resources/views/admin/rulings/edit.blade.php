@push('css')
    @vite(['resources/css/admin.css'])
@endpush

@include('components.head')

<body>
@include('components.admin.nav')
 <main>
        <div id="wrapper">
            <h1>Edit Card Ruling</h1>
            <div style="margin-bottom: 10px;"><a href="{{ route('admin.rulings.index') }}">Cancel</a></div>
            <form method="post" action="{{ route('admin.rulings.update', ['ruling' => $ruling->id]) }}">
                @csrf
                @method('put')
                <p>{{ $card->name }} ({{ $card->card_set['name'] }})</p>
                <input type="hidden" value="{{ $ruling->card_id }}" name="card_id" id="card_id">
                <label for="text">Card Ruling</label>
                <textarea id="text" name="text" required oninput="updatePreview()">{{ $ruling->text ?? old('text') }}</textarea>

                <label for="bbcode-preview">Text Preview</label>
                <div id="bbcode-preview" style="margin-bottom: 10px; font-size: 14px;">
                </div>

                @if ($errors->any())
                    @foreach ($errors->all() as $error)
                        <div class="error">{{ $error }}</div>
                    @endforeach
                @endif
                <button type="submit" class="site-button">Save</button>
            </form>
            <form method="post" action="{{ route('admin.rulings.destroy', ['ruling' => $ruling->id]) }}" onsubmit="return confirm('Are you sure you want to delete this ruling?');">
                @csrf
                @method('delete')
                <button type="submit" class="site-button">Delete</button>
            </form>
        </div>
    </main>
    <script>
       
    function updatePreview() {
        const notesInput = document.getElementById('text');
        const previewDiv = document.getElementById('bbcode-preview');
        const bbcodeText = notesInput.value;
        const htmlContent = bbcodeToHTML(bbcodeText);
        previewDiv.innerHTML = htmlContent;
    }

    function bbcodeToHTML(text) {
        if (typeof text !== 'string') {
            return '';
        }

        // Escape HTML characters to prevent HTML injection.
        text = text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');

        // Basic formatting tags
        text = text
            .replace(/\[b\](.*?)\[\/b\]/gis, '<strong>$1</strong>')
            .replace(/\[i\](.*?)\[\/i\]/gis, '<em>$1</em>')
            .replace(/\[u\](.*?)\[\/u\]/gis, '<u>$1</u>')
            .replace(/\[s\](.*?)\[\/s\]/gis, '<s>$1</s>');

        // Convert unordered lists
        text = text.replace(/\[list\]([\s\S]*?)\[\/list\]/gi, (match, content) => {
            const items = content
                .split(/\[\*\]/i)
                .map(item => item.trim())
                .filter(item => item.length > 0)
                .map(item => `<li>${item}</li>`)
                .join('');

            return `<ul>${items}</ul>`;
        });

        // Convert line breaks
        text = text.replace(/\r\n|\r|\n/g, '<br>');

        return text;
    }
    </script>
</body>