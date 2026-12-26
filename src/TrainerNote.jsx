import { useRef, useEffect, useState } from 'react'
import { useOutletContext } from 'react-router'

  const NOTE_KEY = "pokedex-note";

  const emptyDraft = { pokemonId: "", title: "", text: ""}
  const fieldClass = "block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 aria-invalid:border-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
  const buttonClass = "rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
  const errorClass = "text-sm text-red-700"

  function TrainerNote() {
    const { roster } = useOutletContext();
    const [draft, setDraft] = useState(emptyDraft)
    const [errors, setErrors] = useState({})
    const [editingId, setEditingId] = useState(null)
    const [deletingId, setDeletingId] = useState(null)
    const [pokemonFilter, setPokemonFilter] = useState("")
    const nextNoteId = useRef(1)
    const pokemonField = useRef(null)

    const [notes, setNotes] = useState(() => {
      try {
        const savedNotes = localStorage.getItem(NOTE_KEY);

        if (!savedNotes) {
          return [];
        }

        const parsedNotes = JSON.parse(savedNotes);

        if (!Array.isArray(parsedNotes)) {
          return [];
        }

        return parsedNotes;

      } catch (error) {
        console.error("Failed ot load notes:", error);
        return [];
      }
    })

    useEffect(() => {
      localStorage.setItem(NOTE_KEY, JSON.stringify(notes));
    }, [notes]);

    const noteLength = draft.text.trim().length
    const visibleNotes = notes.filter(note =>
      pokemonFilter === "" || note.pokemonId === Number(pokemonFilter)
    )

    function resetForm() {
      setDraft(emptyDraft)
      setErrors({})
      setEditingId(null)
    }


    function handleSubmit(event) {
      event.preventDefault()

      const pokemonId = Number(draft.pokemonId)
      const title = draft.title.trim()
      const text = draft.text.trim()
      const nextErrors = {}

      if (draft.pokemonId === "") {
        nextErrors.pokemonId = "Choose a Pokémon."
      }

      if (title.length < 3 || title.length > 30) {
        nextErrors.title = "Enter a title between 3 and 30 characters."
      } else if (notes.some(note =>
        note.id !== editingId &&
        note.pokemonId === pokemonId &&
        note.title.toLowerCase() === title.toLowerCase()
      )) {
        nextErrors.title = "This Pokémon already has a note with that title."
      }

      if (text.length < 5 || text.length > 80) {
        nextErrors.text = "Enter a note between 5 and 80 characters."
      }

      if (Object.keys(nextErrors).length > 0) {
        setErrors(nextErrors)
        return
      }

      if (editingId === null) {
        const newNote = { id: nextNoteId.current, pokemonId, title, text }
        nextNoteId.current += 1
        setNotes(currentNotes => [newNote, ...currentNotes])
      } else {
        const updatedNote = { id: editingId, pokemonId, title, text }
        setNotes(currentNotes => currentNotes.map(note =>
          note.id === editingId ? updatedNote : note
        ))
      }
      resetForm()
    }

    function editNote(note) {
      setEditingId(note.id)
      setDraft({
        pokemonId: String(note.pokemonId),
        title: note.title,
        text: note.text })
      setErrors({})
      pokemonField.current.focus()
    }

    function deleteNote(id) {
      setNotes(currentNotes => currentNotes.filter(note => note.id !== id))
      setDeletingId(null)
      if (editingId === id) {
        resetForm()
      }
    }

    return (
      <main className='flex flex-col'>

          <form onSubmit={handleSubmit} className='flex flex-col'>
              <label htmlFor="pokemon-note" className='text-xl font-bold'>Pokemon</label>
              
              <select
                id="notebook-pokemon"
                ref={pokemonField}
                required
                className={fieldClass}
                value={draft.pokemonId}
                onChange={event => setDraft({ ...draft, pokemonId: event.target.value })}
                aria-invalid={Boolean(errors.pokemonId)}
                aria-describedby={errors.pokemonId ? "notebook-pokemon-error" : undefined}
              >
                <option value="">Choose a Pokémon</option>
                {roster.map(pokemon => (
                    <option key={pokemon.id} value={pokemon.id}>
                        {pokemon.name}
                </option>
                ))}
              </select>
              {errors.pokemonId && (
                <p id="notebook-pokemon-error" role="alert" className={errorClass}>{errors.pokemonId}</p>
              )}

            <div className="space-y-1">
              <label htmlFor="notebook-title" className="text-xl font-bol">Title</label>
              <input
                id="notebook-title"
                type="text"
                required
                className={fieldClass}
                value={draft.title}
                onChange={event => setDraft({ ...draft, title: event.target.value })}
                aria-invalid={Boolean(errors.title)}
                aria-describedby={errors.title ? "notebook-title-error" : undefined}
              />
              {errors.title && (
                <p id="notebook-title-error" role="alert" className={errorClass}>{errors.title}</p>
              )}
            </div>

            <div className="space-y-1">
              <label htmlFor="notebook-text" className="text-xl font-bol">Note</label>
              <textarea
                id="notebook-text"
                rows={3}
                required
                className={`${fieldClass} resize-y`}
                value={draft.text}
                onChange={event => setDraft({ ...draft, text: event.target.value })}
                aria-invalid={Boolean(errors.text)}
                aria-describedby={errors.text ? "notebook-text-error notebook-count" : "notebook-count"}
              />
              {errors.text && (
                <p id="notebook-text-error" role="alert" className={errorClass}>{errors.text}</p>
              )}
              <p id="notebook-count" className="text-sm text-slate-600">{noteLength} / 80 characters</p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="submit"
                className="rounded-md bg-emerald-700 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                {editingId === null ? "Add note" : "Save changes"}
              </button>
              <button type="button" className={buttonClass} onClick={resetForm}>Cancel</button>
            </div>

          </form>
          
      </main>
    )
  }

  export default TrainerNote