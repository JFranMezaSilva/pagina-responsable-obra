# Skills de diseño de terceros

Van copiadas en el repositorio porque las sesiones en la nube de Claude Code no
instalan los marketplaces declarados en `.claude/settings.json`. No se actualizan
solas: para hacerlo, reemplaza las carpetas por las del origen y cambia la versión aquí.

| Origen | Carpetas | Versión copiada | Licencia |
| --- | --- | --- | --- |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | las demás (23) | commit `82d613b` | MIT, `LICENSE-emilkowalski` |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | `design-taste-frontend`, `taste-copywriting` | ZIP compactos del release `v2.6.0` | MIT, en cada carpeta |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `impeccable` y `../agents/impeccable-*.md` | 4.13.21, commit `a80f046` | Apache 2.0, en su carpeta |

Las skills se llaman sin prefijo de plugin, por ejemplo `/animate` o `/impeccable audit`.

## Notas

- **taste-skill:** se usa el paquete compacto oficial, sin el kit antiguo (unos 120 MB)
  ni su hook `Stop`.
- **impeccable:** no se instaló su hook, que revisa cada edición de forma automática.
  La primera vez que se usa, `impeccable/scripts/impeccable` descarga su motor (un
  binario) de los releases de GitHub a `~/.impeccable` y comprueba su SHA-256.
