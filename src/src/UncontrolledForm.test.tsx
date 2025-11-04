import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { UncontrolledForm } from "./UncontrolledForm";

describe("UncontrolledForm", () => {
  test("invia i dati inseriti nel form", async () => {
    // Simula alert
    const alertMock = vi.spyOn(window, "alert").mockImplementation(() => {});

    render(<UncontrolledForm />);

    const nameInput = screen.getByPlaceholderText("Inserisci il nome");
    const emailInput = screen.getByPlaceholderText("Inserisci l'email");
    const submitButton = screen.getByRole("button", { name: /invia/i });

    await userEvent.type(nameInput, "Simone");
    await userEvent.type(emailInput, "simone@test.com");
    await userEvent.click(submitButton);

    expect(alertMock).toHaveBeenCalledWith("Nome: Simone, Email: simone@test.com");

    alertMock.mockRestore();
  });
});
