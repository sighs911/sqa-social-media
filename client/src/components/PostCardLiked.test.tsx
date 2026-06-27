import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import PostCard from "./PostCard";

describe("PostCard", () => {
  it("deve alterar de Curtir para Curtido", async () => {
    render(
      <PostCard
        post={{
          id: 1,
          title: "Título",
          body: "Conteúdo",
          liked: false,
        }}
        isAuthenticated={true}
        onLike={() => Promise.resolve()}
      />
    );

    fireEvent.click(screen.getByRole("button"));

    await waitFor(() => {
      expect(screen.getByText("Curtido")).toBeTruthy();
    });
  });
});