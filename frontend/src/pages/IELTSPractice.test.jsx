import { beforeEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import IELTSPractice from "./IELTSPractice";
import { AuthProvider } from "../context/AuthContext";

const renderPractice = (props = {}) =>
  render(
    <AuthProvider>
      <IELTSPractice {...props} />
    </AuthProvider>
  );

describe("IELTSPractice", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("renders the listening sample and requires all answers before scoring", () => {
    renderPractice();
    expect(screen.getByRole("heading", { name: /build your IELTS skills/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /check answers & save/i })).toBeDisabled();
    fireEvent.click(screen.getByLabelText("The library"));
    expect(screen.getByRole("button", { name: /check answers & save/i })).toBeDisabled();
  });

  it("scores a completed reading set and saves it locally", () => {
    renderPractice();
    fireEvent.click(screen.getByRole("button", { name: "Reading" }));
    fireEvent.click(screen.getByLabelText("Urban heat"));
    fireEvent.click(screen.getByLabelText("Walk regularly"));
    fireEvent.click(screen.getByLabelText("Benefits are unequal"));
    fireEvent.click(screen.getByLabelText("Location, quality and access"));
    fireEvent.click(screen.getByLabelText("It identifies local needs"));
    fireEvent.click(screen.getByRole("button", { name: /check answers & save/i }));
    expect(screen.getByText("5/5 correct")).toBeInTheDocument();
    expect(screen.getByText(/saved on this device/i)).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem("ieltsmate_practice_v1"))).toHaveLength(1);
  });

  it("saves a writing self-assessment without claiming AI scoring", () => {
    renderPractice();
    fireEvent.click(screen.getByRole("button", { name: "Writing" }));
    fireEvent.change(screen.getByLabelText("Your essay"), { target: { value: "A sample essay with a clear argument." } });
    fireEvent.click(screen.getByLabelText("Clear position throughout"));
    fireEvent.click(screen.getByRole("button", { name: /save practice/i }));
    expect(screen.getByText(/estimated practice assessment/i)).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem("ieltsmate_practice_v1"))[0].skill).toBe("Writing");
  });

  it("opens speaking practice from the speaking tab", () => {
    renderPractice({ initialSkill: "Speaking" });
    expect(screen.getByRole("heading", { name: /part 2 · cue card/i })).toBeInTheDocument();
    expect(screen.getByLabelText("Your speaking plan / reflection")).toBeInTheDocument();
  });
});
