import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"Appendix","description":"","frontmatter":{},"headers":[],"relativePath":"docs/resources_download.md","filePath":"docs/resources_download.md"}');
const _sfc_main = { name: "docs/resources_download.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="appendix" tabindex="-1">Appendix <a class="header-anchor" href="#appendix" aria-label="Permalink to &quot;Appendix&quot;">​</a></h1><ul><li>Google Drive: <a href="https://drive.google.com/drive/folders/1KBDH1zUy-BVWoaXQwZ2DIgeiJFdyflGA?usp=sharing" target="_blank" rel="noreferrer">ArmPi FPV Resources</a></li><li>System Image &amp; Source Code：If you want to get the system image and source code, please email us at <a href="mailto:support@hiwonder.com" target="_blank" rel="noreferrer">support@hiwonder.com</a>, and share your order number 😃</li><li>SD Card Formatting Tool：<a href="https://store.hiwonder.com.cn/docs/common/SD_Card_initialize/SD_CardFormatter0500SetupEN.exe" target="_blank" rel="noreferrer">SD_CardFormatter0500SetupEN.exe</a></li><li>Image Burning Tool：<a href="https://store.hiwonder.com.cn/docs/common/Mirror_burning_tool/%E9%95%9C%E5%83%8F%E7%83%A7%E5%BD%95%E5%B7%A5%E5%85%B7.zip" target="_blank" rel="noreferrer">Image Burning Tool.zip</a></li><li>PuTTY（ssh）32bit：<a href="https://store.hiwonder.com.cn/docs/common/Remote_connection_tool/PuTTY%28ssh%29/32/putty-0.72-installer.msi" target="_blank" rel="noreferrer">putty-0.72-installer.msi</a></li><li>PuTTY（ssh）64bit：<a href="https://store.hiwonder.com.cn/docs/common/Remote_connection_tool/PuTTY%28ssh%29/64/putty-64bit-0.72-installer.msi" target="_blank" rel="noreferrer">putty-64bit-0.72-installer.msi</a></li><li>VNC：<a href="https://store.hiwonder.com.cn/docs/common/Remote_connection_tool/VNC/VNC-Viewer-6.17.731-Windows.exe" target="_blank" rel="noreferrer">VNC-Viewer-6.17.731-Windows.exe</a></li><li>MobaXterm：<a href="https://store.hiwonder.com.cn/docs/common/Remote_connection_tool/VNC/MobaXterm_Installer_v22.1.zip" target="_blank" rel="noreferrer">MobaXterm_Installer_v22.1.zip</a></li><li>File Transferring Tool：<a href="https://store.hiwonder.com.cn/docs/common/File_transfer_tool/WinSCP-5.15.3-Setup.exe" target="_blank" rel="noreferrer">WinSCP-5.15.3-Setup.exe</a></li><li>APP Installation Pack (Android)：<a href="https://play.google.com/store/apps/details?id=com.Wonder.Pi" target="_blank" rel="noreferrer">WonderPi</a></li><li>APP Installation Pack（iOS）：<a href="https://apps.apple.com/cn/app/wonderpi/id1477946178" target="_blank" rel="noreferrer">WonderPi</a></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("docs/resources_download.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const resources_download = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  resources_download as default
};
