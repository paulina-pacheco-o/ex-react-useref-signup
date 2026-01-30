import { useMemo, useState, useRef } from "react";

const letters = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()-_=+[]{}|;:'\",.<>?/`~";


function App() {

  const [username, setUsername] = useState("paulinss");
  const [password, setPassword] = useState("Password");
  const [description, setDescription] = useState("");

  const fullNameRef = useRef();
  const specializationRef = useRef();
  const experienceYearsRef = useRef();

  const isUsernameValid = useMemo(() => {
    const charsValid = username.split("").every(char => letters.includes(char.toLowerCase()) || numbers.includes(char)
    );

    return charsValid && username.trim().length >= 6;
  }, [username]);

  const isPasswordValid = useMemo(() => {
    return (
      password.trim().lenght >= 6 &&
      password.split("").some(char => letters.includes(char)) &&
      password.split("").some(char => numbers.includes(char)) &&
      password.split("").some(char => symbols.includes(char))
    )
  }, [password]);

  const isDescriptioValid = useMemo(() => {
    return description.trim().length >= 100 && description.trim().lenght < 1000
  }, [description])

  const handleSubmit = e => {
    e.preventDefault();

    const fullName = fullNameRef.current.value;
    const specialization = specializationRef.current.value;
    const experienceYears = experienceYearsRef.current.value;

    if (
      !fullName.trim() ||
      !username.trim() ||
      !password.trim() ||
      !specialization.trim() ||
      !experienceYears.trim() ||
      experienceYears <= 0 ||
      !description.trim() ||
      !isUsernameValid ||
      !isPasswordValid ||
      !isDescriptioValid
    ) {
      alert("Errore: Compilare tutti i campi correttamente");
      return;
    }
    console.log('Submit effettutato', {
      fullName,
      username,
      password,
      specialization,
      experienceYears,
      description,
    });
  }


  return (
    <div>
      <h1>Web Developer Signup</h1>
      <form onSubmit={handleSubmit}>
        <label>
          <p>Nome Completo</p>
          <input type="text"
            ref={fullNameRef} />
        </label>
        <label>
          <p>Username</p>
          <input type="text"
            value={username}
            onChange={(e => setUsername(e.target.value))} />
          {username.trim() && (
            <p style={{ color: isUsernameValid ? 'green' : 'red' }}>{isUsernameValid ? "Username valido" : "Deve contenere almeno 6 caratteri alfanumerici."}</p>
          )}
        </label>
        <label>
          <p>Password</p>
          <input type="password"
            value={password}
            onChange={(e => setPassword(e.target.value))} />
          {password.trim() && (
            <p style={{ color: isPasswordValid ? 'green' : 'red' }}>{isPasswordValid ? "Password valida" : "Deve contenere almeno 8 caratteri, 1 lettera, 1 numero, 1 simbolo"}</p>
          )}
        </label>
        <select>
          <p>Specializzazione</p>
          <select type="text"
            ref={specializationRef} />
          <option value="Full Stack">Full Stack</option>
          <option value="Frontend">Frontend</option>
          <option value="Backend">Backend</option>
        </select>
        <label>
          <p>Anni di esperienza</p>
          <input type="number"
            ref={experienceYearsRef} />
        </label>
        <label>
          <p>Descrizione</p>
          <textarea type="text"
            value={description}
            onChange={(e => setDescription(e.target.value))} />
          {description.trim() && (
            <p style={{ color: isDescriptioValid ? 'green' : 'red' }}>{isDescriptioValid ? "Descrizione valida" : `Deve contenere tra 100 e 1000 caratteri (${description.trim().length})`}</p>
          )}
        </label>
        <button type="submit">Registrati</button>
      </form>
    </div>
  )
}

export default App;