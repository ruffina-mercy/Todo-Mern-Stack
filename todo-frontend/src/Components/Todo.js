import React, { useState, useEffect } from "react";

function Todo() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [editId, setEditId] = useState(-1);
  const baseUrl = "http://localhost:8000";

  // Edit
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const handleSubmit = () => {
    setError("");
    // check inputs
    if (title.trim() !== "" && description.trim() !== "") {
      fetch(baseUrl + "/todos", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({ title, description }),
      })
        .then((res) => {
          if (res.ok) {
            // add item to list
            setTodos([...todos, { title, description }]);
            setMessage("Item added successfully");
            setTimeout(() => {
              setMessage("");
            }, 3000);
            setTitle("");
            setDescription("");
          } else {
            // set error
            setError("Unable to create Todo Item");
          }
        })
        .catch(() => {
          setError("Unable to create Todo Item");
        });
    }
  };

  const getItems = () => {
    fetch(baseUrl + "/todos")
      .then((res) => res.json())
      .then((res) => {
        setTodos(res);
      });
  };

  const handleEdit = (item) => {
    setEditId(item._id);
    setEditTitle(item.title);
    setEditDescription(item.description);
  };

  const handleUpdate = () => {
    setError("");
    // check inputs
    if (editTitle.trim() !== "" && editDescription.trim() !== "") {
      fetch(baseUrl + "/todos/" + editId, {
        method: "PUT",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          title: editTitle,
          description: editDescription,
        }),
      })
        .then((res) => {
          if (res.ok) {
            // update item to list
            const updatedTodos = todos.map((item) => {
              if (item._id == editId) {
                item.title = editTitle;
                item.description = editDescription;
              }
              return item;
            });
            setTodos(updatedTodos);
            setMessage("Item updated successfully");
            setTimeout(() => {
              setMessage("");
            }, 3000);
            setEditTitle("");
            setEditDescription("");
            setEditId(-1);
          } else {
            // set error
            setError("Unable to create Todo Item");
          }
        })
        .catch(() => {
          setError("Unable to create Todo Item");
        });
    }
  };

  const handleEditCancel = () => {
    setEditId(-1);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure want to delete")) {
      fetch(baseUrl + "/todos/" + id, {
        method: "DELETE",
      }).then(() => {
        const updatedTodos = todos?.filter((item) => item._id !== id);
        setTodos(updatedTodos);
      });
    }
  };

  useEffect(() => {
    getItems();
  }, []);

  return (
    <>
      <div className="row bg-success text-light">
        <h1>Todo Project with MERN stack</h1>
      </div>
      <div className="row">
        <h3>Add Item</h3>
        {message && <p className="text-success">{message}</p>}
        <div className="form-group d-flex gap-2">
          <input
            placeholder="Title"
            className="form-control"
            onChange={(e) => setTitle(e.target.value)}
            value={title}
            type="text"
          />
          <input
            placeholder="Description"
            className="form-control"
            onChange={(e) => setDescription(e.target.value)}
            value={description}
            type="text"
          />
          <button className="btn btn-dark" onClick={handleSubmit}>
            Submit
          </button>
        </div>
        {error && <p className="text-danger">{error}</p>}
      </div>
      <div className="row mt-3">
        <h3>Tasks</h3>
        <div className="col-md-6">
          <ul className="list-group">
            {todos?.map((item) => {
              return (
                <li className="list-group-item d-flex justify-content-between align-items-center bg-info my-2">
                  <div className="d-flex flex-column me-2">
                    {editId == -1 || editId !== item._id ? (
                      <>
                        <span className="fw-bold">{item?.title}</span>
                        <span>{item?.description}</span>
                      </>
                    ) : (
                      <div className="form-group d-flex gap-2">
                        <input
                          placeholder="Title"
                          className="form-control"
                          onChange={(e) => setEditTitle(e.target.value)}
                          value={editTitle}
                          type="text"
                        />
                        <input
                          placeholder="Description"
                          className="form-control"
                          onChange={(e) => setEditDescription(e.target.value)}
                          value={editDescription}
                          type="text"
                        />
                      </div>
                    )}
                  </div>
                  <div className="d-flex gap-2">
                    {editId == -1 || editId !== item._id ? (
                      <button
                        className="btn btn-warning"
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </button>
                    ) : (
                      <button
                        className="btn btn-warning"
                        onClick={handleUpdate}
                      >
                        Update
                      </button>
                    )}
                    {editId == -1 ? (
                      <button
                        className="btn btn-danger"
                        onClick={() => handleDelete(item._id)}
                      >
                        Delete
                      </button>
                    ) : (
                      <button
                        className="btn btn-danger"
                        onClick={handleEditCancel}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}

export default Todo;
