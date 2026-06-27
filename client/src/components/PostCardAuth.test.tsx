import { render, screen, fireEvent } from "@testing-library/react";
import PostCard from "./PostCard";

describe("PostCard", () => {
  it("deve exibir alerta quando usuário não está autenticado", () => {
    window.alert = jest.fn();

    render(
      <PostCard
        post={{
          id: 1,
          title: "Título",
          body: "Conteúdo",
          liked: false,
        }}
        isAuthenticated={false}
        onLike={() => Promise.resolve()}
      />
    );

    fireEvent.click(screen.getByRole("button"));

    expect(window.alert).toHaveBeenCalledWith(
      "Você precisa estar autenticado para curtir posts!"
    );
  });
});