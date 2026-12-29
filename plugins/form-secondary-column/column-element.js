import i18n from "../../i18n";
import { openInNewTab } from "../sidebar-panel/panel-elements";
import { watchLocalNetworkPermission } from "./local-network-permission";

import previewIcon from "inline:../../images/preview-icon.svg";
import closeIcon from "inline:../../images/close-icon.svg";
import refreshIcon from "inline:../../images/refresh-icon.svg";
import mobileIcon from "inline:../../images/mobile-icon.svg";
import desktopIcon from "inline:../../images/desktop-icon.svg";
import fullSizeIcon from "inline:../../images/full-size-icon.svg";

export const openedState = {
  isOpened: false,
  link: null,
};

export const createSecondaryColumn = (rerender, baseLink, onIframeClose) => {
  const panelElement = document.createElement("div");
  panelElement.className = "plugin-live-preview__secondary-column";

  panelElement.innerHTML = /*html*/ `
      <div class="plugin-live-preview__status-bar">
        <div class="plugin-live-preview__status-bar__wrapper">
          <div class="plugin-live-preview__status-dot"></div>
          <div class="plugin-live-preview__status-info">${i18n.t("Connecting")}</div>
          <button 
            class="plugin-live-preview__status-button 
                  plugin-live-preview__status-button--blue 
                  plugin-live-preview__refresh"
            type="button"
            title="${i18n.t("RefreshPreview")}"
            aria-label="${i18n.t("RefreshPreview")}"
          >
            ${refreshIcon}
          </button>
        </div>

        <div class="plugin-live-preview__status-bar__wrapper plugin-live-preview__status-bar__wrapper--middle">
          <button 
            class="plugin-live-preview__status-button plugin-live-preview__size-button"
            data-size="mobile"
            type="button"
            title="${i18n.t("MobileView")}"
            aria-label="${i18n.t("MobileView")}"
            aria-pressed="false"
          >
            ${mobileIcon}
          </button>
          <button 
            class="plugin-live-preview__status-button 
                  plugin-live-preview__status-button--blue 
                  plugin-live-preview__size-button"
            data-size="desktop"
            type="button"
            title="${i18n.t("DesktopView")}"
            aria-label="${i18n.t("DesktopView")}"
            aria-pressed="true"
          >
            ${desktopIcon}
          </button>
          <button 
            class="plugin-live-preview__status-button plugin-live-preview__size-button"
            data-size="full-size"
            type="button"
            title="${i18n.t("FullScreenView")}"
            aria-label="${i18n.t("FullScreenView")}"
            aria-pressed="false"
          >
            ${fullSizeIcon}
          </button>
        </div>

        <div class="plugin-live-preview__status-bar__wrapper plugin-live-preview__status-bar__wrapper--end">
          <a
            class="plugin-live-preview__status-button plugin-live-preview__open-tab"
            title="${i18n.t("OpenInNewTab")}"
            aria-label="${i18n.t("OpenInNewTab")}"
          >
            ${previewIcon}
          </a>
          <button 
            class="plugin-live-preview__status-button plugin-live-preview__close"
            type="button"
            title="${i18n.t("ClosePreview")}"
            aria-label="${i18n.t("ClosePreview")}"
          >
            ${closeIcon}
          </button>
        </div>
    </div>
  `;

  const button = panelElement.querySelector(".plugin-live-preview__close");
  button.onclick = () => {
    onIframeClose(rerender);
  };

  const openInNewTabLink = panelElement.querySelector(
    ".plugin-live-preview__open-tab",
  );

  const link = openedState.link || baseLink;

  openInNewTabLink.href = link;

  openInNewTabLink.onclick = (event) => {
    event.preventDefault();
    openInNewTab(link);
  };

  const iframe = document.createElement("iframe");
  iframe.src = link;
  iframe.className = "plugin-live-preview__iframe";
  iframe.referrerPolicy = "origin";
  panelElement.appendChild(iframe);

  panelElement.cleanupPermissionListener = watchLocalNetworkPermission(
    panelElement,
    iframe,
    link,
  );

  const reloadButton = panelElement.querySelector(
    ".plugin-live-preview__refresh",
  );
  reloadButton.onclick = () => {
    iframe.src += "";
  };

  const sizeButtons = panelElement.querySelectorAll(
    ".plugin-live-preview__size-button",
  );

  sizeButtons.forEach((button) => {
    button.onclick = () => {
      if (button.classList.contains("plugin-live-preview__status-button--blue"))
        return;

      const selected = panelElement.querySelectorAll(
        ".plugin-live-preview__size-button.plugin-live-preview__status-button--blue",
      );
      selected.forEach((selected) => {
        selected.classList.remove("plugin-live-preview__status-button--blue");
        selected.setAttribute("aria-pressed", "false");
      });

      button.classList.add("plugin-live-preview__status-button--blue");
      button.setAttribute("aria-pressed", "true");

      const size = button.attributes["data-size"].value;
      panelElement.setAttribute("data-size", size);
    };
  });

  return panelElement;
};
