let savedNotes = [];

exports.createNote = (req, res, next) => {
  if (!req || !req.body) {
    return res.status(400).json({ message: "Request body is required" });
  }
  const { title, content } = req.body ?? {};
  if (!title || !content) {
    return res.status(400).json({ message: "Title and Content are required" });
  }
  const newNote = { id: savedNotes.length + 1, title, content };
  savedNotes.push(newNote);
  res.status(201).json(newNote);
};

exports.getAllNotes = (req, res, next) => {
  res.status(200).json(savedNotes);
};

exports.getSingleNoteDetails = (req, res, next) => {
  const { id } = req.params;
  const note = savedNotes.find((note) => note.id === parseInt(id));
  if (!note) {
    return res.status(404).json({ message: "Note Not Found" });
  }
  res.status(200).json(note);
};

exports.updateNote = (req, res, next) => {
  const { id } = req.params;
  const { title, content } = req.body ?? {};
  const note = savedNotes.find((note) => note.id === parseInt(id));
  if (!note) {
    return res.status(404).json({ message: "Note Not Found" });
  }
  console.log(title, content);
  if(title != undefined) {
    note.title = title;
  }
  if(content != undefined) {
    note.content = content;
  }
  res.status(200).json(note);
};

exports.deleteNote = (req, res, next) => {
  const { id } = req.params;
  const note = savedNotes.find((note) => note.id === parseInt(id));
  if (!note) {
    return res.status(404).json({ message: "Note Not Found" });
  }
  savedNotes = savedNotes.filter((note) => note.id !== parseInt(id));
  res.status(200).json({ message: "Note Deleted Successfully" });
};
