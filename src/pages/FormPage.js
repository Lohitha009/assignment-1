import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const initialData = {
  FirstName: "",
  LastName: "",
  Username: "",
  Email: "",
  password: "",
  CountryCode: "",
  Phone: "",
  Country: "",
  City: "",
  Pan: "",
  Aadhaar: ""
};

function FormPage() {
  const [data, setData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [showPwd, setShowPwd] = useState(false);
  const navigate = useNavigate();

  const validate = (name, value) => {
    let error = "";

    if (!value.trim()) error = "Required";

    if (name === "email" && value) {
      if (!/^\S+@\S+\.\S+$/.test(value)) error = "Invalid email";
    }

    if (name === "password" && value.length < 6) {
      error = "Minimum 6 characters";
    }

    if (name === "pan" && value) {
      if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(value)) error = "Invalid PAN";
    }

    if (name === "aadhaar" && value) {
      if (!/^\d{12}$/.test(value)) error = "Invalid Aadhaar";
    }

    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
    validate(name, value);
  };

  const isFormValid =
    Object.values(data).every(v => v.trim() !== "") &&
    Object.values(errors).every(e => e === "");

  const handleSubmit = e => {
    e.preventDefault();
    navigate("/result", { state: data });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Registration Form</h2>

      {Object.keys(initialData).map(key => (
        <div className="field" key={key}>
          <input
            type={key === "password" && !showPwd ? "password" : "text"}
            name={key}
            placeholder={key.replace(/([A-Z])/g, " $1")}
            value={data[key]}
            onChange={handleChange}
            className={errors[key] ? "error" : ""}
          />

          {key === "password" && (
            <span onClick={() => setShowPwd(!showPwd)}>
              {showPwd ? "Hide" : "Show"}
            </span>
          )}

          {errors[key] && <small>{errors[key]}</small>}
        </div>
      ))}

      <button disabled={!isFormValid}>Submit</button>
    </form>
  );
}

export default FormPage;
