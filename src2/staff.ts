const root = document.getElementById("root");
if (import.meta.env.VITE_NEON_AUTH_URL) {
  void import("./index").catch(() => {
    if (root) root.textContent = "The administration app could not load.";
  });
} else if (root) {
  const message = document.createElement("p");
  message.textContent = "Administration is unavailable because the Neon Auth URL has not been configured.";
  root.append(message);
}

export {};
