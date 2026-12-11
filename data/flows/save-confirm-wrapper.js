registerData("flows/save-confirm-wrapper", {
  "title": "SaveAndConfirmProcess · v108",
  "summary": "Oracle XML：先 Save、再 BusinessProcessor OP10；內層正常返回後外層 End。",
  "context": [
    "saveConfirmWrapper",
    "saveConfirmMappingInventory"
  ],
  "steps": [
    {
      "id": "save",
      "node": "saveConfirmSave",
      "shared": "boa-bpm-009"
    },
    {
      "id": "op10",
      "node": "saveConfirmOp10"
    },
    {
      "id": "confirm-bpm",
      "node": "saveConfirmInner",
      "detail": "confirm-op10"
    },
    {
      "id": "end",
      "node": "saveConfirmEnd"
    }
  ]
});
