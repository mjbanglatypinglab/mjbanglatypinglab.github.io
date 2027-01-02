try {
 const mod = await import('https://esm.sh/unicode2ascii@1.1.0');
 const convert = mod.ConvertToASCII || mod.default?.ConvertToASCII;
 const convertBack = mod.ConvertToUnicode || mod.default?.ConvertToUnicode;
 if (typeof convert === 'function') { window.unicodeToBijoy = text => convert('bijoy', text); window.bijoyToUnicode = typeof convertBack === 'function' ? text => convertBack('bijoy', text) : null; window.bijoyConverterReady = true; }
 else { window.bijoyConverterReady = false; }
} catch (e) { window.bijoyConverterReady = false; }
window.dispatchEvent(new Event('bijoy-converter-ready'));
