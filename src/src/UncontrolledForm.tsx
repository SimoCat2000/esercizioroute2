import { useRef } from "react";

export function UncontrolledForm() {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = nameRef.current?.value;
    const email = emailRef.current?.value;
    alert(`Nome: ${name}, Email: ${email}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Nome:
        <input type="text" ref={nameRef} placeholder="Inserisci il nome" />
      </label>
      <label>
        Email:
        <input type="email" ref={emailRef} placeholder="Inserisci l'email" />
      </label>
      <button type="submit">Invia</button>
    </form>
  );
}
