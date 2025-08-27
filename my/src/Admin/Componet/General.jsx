import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { useState } from "react";

const General = () => {
  const [cnt, setcnt] = useState(0);
  const [formData, setFormData] = useState({
    Name: '',
    Description: '',
    Status: 0,
    Img: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5298/api/GeneralForm', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('Form submitted successfully!');
        setFormData({
          Name: '',
          Description: '',
          Status: 0,
          Img: ''
        });
        setcnt(0);
      } else {
        alert('Form submission failed');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <>
      <Navbar />
      <Sidebar />
      <div className="content-wrapper">
        <section className="content-header">
          <div className="container-fluid">
            <div className="row mb-2">
              <div className="col-sm-6">
                <h1>General Form</h1>
              </div>
              <div className="col-sm-6">
                <ol className="breadcrumb float-sm-right">
                  <li className="breadcrumb-item"><a href="/Dashboard">Home</a></li>
                  <li className="breadcrumb-item active">General Form</li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="content">
          <div className="container-fluid">
            <div className="row">
              <div className="col-md-6">
                <div className="card card-primary">
                  <div className="card-header">
                    <h3 className="card-title">FORM</h3>
                  </div>
                  <form onSubmit={handleSubmit}>
                    <div className="card-body">
                      <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter Name"
                          value={formData.Name}
                          onChange={(e) => setFormData({ ...formData, Name: e.target.value })}
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Description"
                          value={formData.Description}
                          onChange={(e) => setFormData({ ...formData, Description: e.target.value })}
                        />
                      </div>

                      <div className="form-group">
                        <label>Status</label><br />
                        {formData.Status}<br />
                        <input
                          type="button"
                          value="     +     "
                          onClick={() => {
                            setcnt(cnt + 1);
                            setFormData({ ...formData, Status: formData.Status + 1 });
                          }}
                        />
                        <input
                          type="button"
                          value="     -     "
                          onClick={() => {
                            setcnt(cnt - 1);
                            setFormData({ ...formData, Status: formData.Status - 1 });
                          }}
                        />
                      </div>

                      <div className="form-group">
                        <label>Image URL</label>
                        <div className="input-group">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Image URL"
                            value={formData.Img}
                            onChange={(e) => setFormData({ ...formData, Img: e.target.value })}
                          />
                          <button type="button" className="btn btn-secondary">Upload</button>
                        </div>
                      </div>
                    </div>

                    <div className="card-footer">
                      <input type="submit" value="Submit" className="btn btn-primary" />
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default General;
