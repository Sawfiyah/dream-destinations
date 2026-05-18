import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import dayjs from "dayjs";
import avatar from "../assets/avatar.jpg";
import "./Onboarding.css";

function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1 = form, 2 = passport reveal
  const [form, setForm] = useState({
    name: "",
    surname: "",
    nationality: "Nigerian",
    avatar: "",
    gender: "",
    dob: "",
  });

  function handleImageUpload(e) {
    const file = e.target.files[0];

    if (!file) return;

    const imageURL = URL.createObjectURL(file);

    setForm({
      ...form,
      image: imageURL,
    });
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit() {
    if (!form.name || !form.surname || !form.gender)
      return alert("Please fill in all fields!");
    // Save to localStorage so the whole app can access it
    localStorage.setItem("traveller", JSON.stringify(form));
    setStep(2);
  }

  function handleBoard() {
    navigate("/departures");
  }

  const dateOfIssue = dayjs().format("YYYY-MM-DD");
  const dateOfExpiry = dayjs().add(5, "year").format("YYYY-MM-DD");

  return (
    <div className="onboarding">
      <div className="onboarding__overlay" />

      <AnimatePresence mode="wait">
        {/* -------- STEP 1: The Form -------- */}
        {step === 1 && (
          <motion.div
            key="form"
            className="onboarding__box"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.6 }}
          >
            <p className="onboarding__label">PASSENGER CHECK-IN</p>
            <h2 className="onboarding__title">Create Your Traveller Profile</h2>

            <div className="onboarding__upload">
              <img
                src={form.image || avatar}
                alt="Passport preview"
                className="onboarding__preview"
              />

              <div className="file-upload-wrapper">
                <input
                  className="hidden-file-input"
                  id="passport-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                />

                <label htmlFor="passport-upload" className="custom-file-button">
                  Upload Passport Photo
                </label>
              </div>
            </div>

            <input
              className="onboarding__input"
              type="text"
              name="name"
              placeholder="Your first name"
              value={form.name}
              onChange={handleChange}
            />

            <input
              className="onboarding__input"
              type="text"
              name="surname"
              placeholder="Your surname name"
              value={form.surname}
              onChange={handleChange}
            />

            <input
              className="onboarding__input"
              type="text"
              name="gender"
              placeholder="Male or Female"
              value={form.gender}
              onChange={handleChange}
            />

            <input
              className="onboarding__input"
              type="date"
              name="dob"
              value={form.dob}
              onChange={handleChange}
            />

            <motion.button
              className="onboarding__btn"
              onClick={handleSubmit}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Generate My Passport
            </motion.button>
          </motion.div>
        )}

        {/* -------- STEP 2: Passport Reveal -------- */}
        {step === 2 && (
          <motion.div
            key="passport"
            className="onboarding__passport-wrap"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="onboarding__label">YOUR PASSPORT IS READY</p>

            {/* Passport card */}
            <div className="passport">
              <div className="passport__cover">
                <p className="passport__country">FEDERAL REPUBLIC OF DREAMS</p>

                <p className="passport__word">PASSPORT</p>
                <p className="passport__vertical-number">AA456123</p>
              </div>

              <div className="passport__inner">
                <img
                  className="passport__avatar"
                  src={form.image || avatar}
                  alt="Traveller"
                />
                <div className="passport__details">
                  <div className="passport__field">
                    <span className="passport__field-label">Surname</span>
                    <span className="passport__field-value">
                      {form.surname.toUpperCase()}
                    </span>
                  </div>
                  <div className="passport__field">
                    <span className="passport__field-label">Given Names</span>
                    <span className="passport__field-value">
                      {form.name.toUpperCase()}
                    </span>
                  </div>
                  <div className="passport__field">
                    <span className="passport__field-label">Date of birth</span>
                    <span className="passport__field-value">{form.dob}</span>
                  </div>
                  <div className="passport__field">
                    <span className="passport__field-label">Date of issue</span>
                    <span className="passport__field-value">{dateOfIssue}</span>
                  </div>
                  <div className="passport__field">
                    <span className="passport__field-label">
                      Date of expiry
                    </span>
                    <span className="passport__field-value">
                      {dateOfExpiry}
                    </span>
                  </div>
                </div>
                <div className="passport__details">
                  <div className="passport__field">
                    <span className="passport__field-label">Passport No</span>
                    <span className="passport__field-value">AA456123</span>
                  </div>
                  <div className="passport__field">
                    <span className="passport__field-label">NIN</span>
                    <span className="passport__field-value">9876543210</span>
                  </div>
                  <div className="passport__field">
                    <span className="passport__field-label">Sex</span>
                    <span className="passport__field-value">
                      {form.gender.toUpperCase()}
                    </span>
                  </div>
                  <div className="passport__field">
                    <span className="passport__field-label">
                      Holder's Signature
                    </span>
                    <span className="passport__field-value signature">
                      {form.name.toLowerCase()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Fake MRZ strip at the bottom like a real passport */}
              <div className="passport__mrz">
                <p>
                  P&lt;DRM{form.surname.toUpperCase().replace(/\s/g, "<")}
                  {"<".repeat(2)}
                  {form.name.toUpperCase().replace(/\s/g, "<")}
                  {"<".repeat(20)}
                </p>
                <p>
                  DREAM{"<".repeat(10)}DESTINATIONS{"<".repeat(5)}
                </p>
              </div>
            </div>

            <motion.button
              className="onboarding__btn"
              onClick={handleBoard}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Board Your Flight ✈
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Onboarding;
