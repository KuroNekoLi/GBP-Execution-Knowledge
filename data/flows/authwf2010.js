registerData("flows/authwf2010", {
  "code": "AUTHWF2010",
  "title": "核決工作建立",
  "summary": "AUTHWF2010 內部 · BB_0001 正常主線",
  "context": [
    "binding",
    "creationService",
    "adapter",
    "tasklet",
    "cleanup",
    "iterate",
    "normal",
    "exception",
    "return",
    "convert",
    "persist"
  ],
  "steps": [
    {
      "id": "query",
      "node": "initialQuery",
      "title": "取得這筆交易的核決要求",
      "code": "BB_0001 · UMS",
      "detail": "initial-requirements"
    },
    {
      "id": "group",
      "node": "group",
      "title": "依核決路徑分組"
    },
    {
      "id": "pathLoop",
      "node": "pathLoop",
      "title": "建立各 Path 的核決工作",
      "detail": "persist-per-path"
    }
  ]
});
