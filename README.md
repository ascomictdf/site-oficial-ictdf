# Site oficial do ICTDF

Site do Instituto de Cardiologia e Transplantes do Distrito Federal.

- `site/`: site estático pronto para publicação
- `src/`: código que gera as páginas

## Uso

```
node src/build.mjs      # gera as páginas em site/
node src/servidor.mjs   # abre o site localmente na porta 4173
```

As páginas em `site/*.html` são geradas: edite os arquivos em `src/` e rode o build.

## Vercel

Importe este repositório na Vercel. O `vercel.json` já aponta para a pasta `site/`.
