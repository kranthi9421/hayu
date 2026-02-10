import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Count from "./Count";

describe("Count component", () => {
  test("increments and decrements the count", async () => {
    const user = userEvent.setup();
    render(<Count />);

    // initial count
    const heading = screen.getByRole("heading", { level: 6 });
    expect(heading).toHaveTextContent("0");

    // buttons
    const incrementBtn = screen.getByRole("button", { name: /increment/i });
    const decrementBtn = screen.getByRole("button", { name: /decrement/i });

    // increment
    await user.click(incrementBtn);
    expect(heading).toHaveTextContent("1");

    // decrement
    await user.click(decrementBtn);
    expect(heading).toHaveTextContent("0");
  });
});
