import { render, screen } from "@testing-library/react";
import PostCard from "./PostCard";

describe("PostCard", () => {
  it("deve iniciar com texto Curtir quando post não está curtido", () => {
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

    expect(screen.getByText("Curtir")).toBeTruthy();
  });
});