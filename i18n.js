import i18n from "i18next";

i18n.init({
  fallbackLng: "en",
  supportedLngs: ["en", "pl"],
  resources: {
    en: {
      translation: {
        ApiKey: "API key",
        ApiKeyHelpText: "Read only scoped API key",
        BaseURL: "Page base URL",
        ClosePreview: "Close preview",
        Config: "Links configuration",
        Connected: "Live preview connected",
        Connecting: "Live preview connecting",
        ContentTypes: "Content types",
        DesktopView: "Desktop view",
        EditorKey: "Client Authorisation Key",
        EditorKeyHelpText:
          "Key to view drafts and cache revalidation. It is defined in your application's environment variables",
        FullScreenView: "Full screen view",
        LivePreviewPermissionDenied:
          "The preview application is running on localhost, but your browser blocked the required access. " +
          "Open the site settings next to the address bar, " +
          "allow the permissions required to connect to localhost, and refresh the preview.",
        LivePreviewUnavailable: "Live preview is unavailable",
        LivePreviewUpdated: "Live preview updated {{time}}",
        MobileView: "Mobile view",
        OpenInNewTab: "Open preview in a new tab",
        Preview: "Live Preview",
        RefreshPreview: "Refresh preview",
        RouteTemplate: "Page route template",
        SaveToPreview: "Save the content to enable preview",
        UrlTemplate: "URL template",
      },
    },
    pl: {
      translation: {
        ApiKey: "Klucz API",
        ApiKeyHelpText: "Klucz tylko do odczytu",
        BaseURL: "Podstawowy adres strony",
        ClosePreview: "Zamknij podgląd",
        Config: "Konfiguracja linków",
        Connected: "Połączono z podlągem rzeczywistym",
        Connecting: "Łączenie z podlągem rzeczywistym",
        ContentTypes: "Definicje typu",
        DesktopView: "Widok na komputerze",
        EditorKey: "Klucz autoryzacji klienta",
        EditorKeyHelpText:
          "Klucz umożliwiający podgląd draftów i rewalidacji cache. " +
          "Jest on zdefiniowany w zmiennych środowiskowych Twojej aplikacji",
        FullScreenView: "Widok pełnoekranowy",
        LivePreviewPermissionDenied:
          "Aplikacja podglądu działa na localhost, ale przeglądarka zablokowała wymagany dostęp. " +
          "Otwórz ustawienia witryny przy pasku adresu, " +
          "zezwól na uprawnienia wymagane do połączenia z localhostem i odśwież podgląd.",
        LivePreviewUnavailable: "Podgląd jest niedostępny",
        LivePreviewUpdated: "Zaktualizowano podgląd rzeczywisty {{time}}",
        MobileView: "Widok mobilny",
        OpenInNewTab: "Otwórz podgląd w nowej karcie",
        Preview: "Podgląd na żywo",
        RefreshPreview: "Odśwież podgląd",
        RouteTemplate: "Szablon ścieżki do strony",
        SaveToPreview: "Zapisz element aby włączyć podgląd",
        UrlTemplate: "Szablon adresu URL",
      },
    },
  },
});

export default i18n;
