<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Card;
use App\Models\CardSet;
use App\Models\Ruling;
use Illuminate\Http\Request;

class RulingController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $rulings = Ruling::orderBy('card_id', 'asc')->orderBy('updated_at', 'desc')->get();

        return view('admin.rulings.index', [
            'rulings' => $rulings
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $cards = Card::orderBy('name', 'asc')->get();

        /*foreach($cards as $card) {
            $card['set_name'] = $card->cardset()->name;
        }*/

        return view('admin.rulings.create', ['cards' => $cards]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'text' => 'string|required|max:4096',
            'card_id' => 'integer|required'
        ]);

        $ruling = new Ruling($validated);
        $ruling->save();

        return redirect(route('admin.rulings.index'));
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $ruling = Ruling::findOrFail($id);
        $card = Card::findOrFail($ruling->card_id);

        return view('admin.rulings.edit', [
            'ruling' => $ruling,
            'card' => $card
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $validated = $request->validate([
            'text' => 'string|required|max:4096',
            'card_id' => 'integer|required'
        ]);

        $ruling = Ruling::findOrFail($id);
        $ruling->update($validated);

        return redirect(route('admin.rulings.index'));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $ruling = Ruling::findOrFail($id);

        $ruling->delete();
        return redirect(route('admin.rulings.index'));
    }
}
