export const clerkAppearance = {
  layout: {
    logoImageUrl: "/images/logo.svg", // حطي اللوجو في public/images
    logoPlacement: "inside" as const,
    socialButtonsVariant: "blockButton" as const,
  },
  variables: {
    colorPrimary: "#FE5933",
    colorText: "#000000",
    colorBackground: "#FFFFFF",
    borderRadius: "0.75rem",
    fontFamily: "inherit",
  },
  elements: {
    card: "shadow-none border border-black rounded-3xl",
    headerTitle: "text-xl font-bold",
    headerSubtitle: "text-sm",
    socialButtonsBlockButton: "border border-black rounded-lg",
    formFieldInput: "border border-black rounded-lg",
    formButtonPrimary:
      "bg-[#FE5933] hover:bg-[#e84d28] rounded-lg normal-case text-sm font-semibold",
    footerActionLink: "text-[#FE5933] hover:text-[#e84d28] font-semibold",
  },
};
