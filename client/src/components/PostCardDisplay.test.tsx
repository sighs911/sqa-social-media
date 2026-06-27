import { render, screen } from "@testing-library/react";
import PostCard from "./PostCard";

describe("PostCard", () => {
  it("deve exibir título e conteúdo", () => {
    render(
      <PostCard
        post={{
          id: 1,
          title: "Título Teste",
          body: "Conteúdo Teste",
          liked: false,
        }}
        isAuthenticated={true}
        onLike={() => Promise.resolve()}
      />
    );

    expect(screen.getByText("Título Teste")).toBeTruthy();
    expect(screen.getByText("Conteúdo Teste")).toBeTruthy();
  });
});