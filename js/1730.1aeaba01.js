/*!
 * vue-admin-better
 * GitHub: https://github.com/zxwk1998/vue-admin-better
 * Gitee: https://gitee.com/chu1204505056/vue-admin-better
 *
 * 版权所有 (c) 2025 vue-admin-better
 * 本项目使用 MIT 许可证
 * 构建时间: 2026-12-12 10:55:16
 */
"use strict";
(self["rspackChunkvue_admin_better"] = self["rspackChunkvue_admin_better"] || []).push([[1730], {
36386: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
/* import */ var _utils_request__rspack_import_0 = __webpack_require__(34648);

function getList(data) {
  return (0,_utils_request__rspack_import_0["default"])({
    url: '/userManagement/getList',
    method: 'post',
    data
  });
}
function doEdit(data) {
  return (0,_utils_request__rspack_import_0["default"])({
    url: '/userManagement/doEdit',
    method: 'post',
    data
  });
}
function doDelete(data) {
  return (0,_utils_request__rspack_import_0["default"])({
    url: '/userManagement/doDelete',
    method: 'post',
    data
  });
}
__webpack_require__.d(__webpack_exports__, {
}, {
  doDelete: doDelete,
  doEdit: doEdit,
  getList: getList
});


}),
3625: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": function() { return /* binding */ UserManagementEdit; }
});

;// CONCATENATED MODULE: ./node_modules/.pnpm/vue-loader@15.9.8_@vue+compiler-sfc@3.5.44_css-loader@7.1.5_@rspack+core@2.3.7_webpack@_cd471a4d19dbb5ed8e73029219520e8c/node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/.pnpm/vue-loader@15.9.8_@vue+compiler-sfc@3.5.44_css-loader@7.1.5_@rspack+core@2.3.7_webpack@_cd471a4d19dbb5ed8e73029219520e8c/node_modules/vue-loader/lib/index.js??vue-loader-options!./src/views/personnelManagement/userManagement/components/UserManagementEdit.vue?vue&type=template&id=0b2ae587&
var render = function () {var _vm=this;var _h=_vm.$createElement;var _c=_vm._self._c||_h;return _c('el-dialog',{attrs:{"title":_vm.title,"visible":_vm.dialogFormVisible,"width":"500px"},on:{"update:visible":function($event){_vm.dialogFormVisible=$event},"close":_vm.close}},[_c('el-form',{ref:"form",attrs:{"label-width":"80px","model":_vm.form,"rules":_vm.rules}},[_c('el-form-item',{attrs:{"label":"用户名","prop":"username"}},[_c('el-input',{attrs:{"autocomplete":"off"},model:{value:(_vm.form.username),callback:function ($$v) {_vm.$set(_vm.form, "username", (typeof $$v === 'string'? $$v.trim(): $$v))},expression:"form.username"}})],1),_c('el-form-item',{attrs:{"label":"密码","prop":"password"}},[_c('el-input',{attrs:{"autocomplete":"off","type":"password"},model:{value:(_vm.form.password),callback:function ($$v) {_vm.$set(_vm.form, "password", (typeof $$v === 'string'? $$v.trim(): $$v))},expression:"form.password"}})],1),_c('el-form-item',{attrs:{"label":"邮箱","prop":"email"}},[_c('el-input',{attrs:{"autocomplete":"off"},model:{value:(_vm.form.email),callback:function ($$v) {_vm.$set(_vm.form, "email", (typeof $$v === 'string'? $$v.trim(): $$v))},expression:"form.email"}})],1),_c('el-form-item',{attrs:{"label":"权限","prop":"permissions"}},[_c('el-checkbox-group',{model:{value:(_vm.form.permissions),callback:function ($$v) {_vm.$set(_vm.form, "permissions", $$v)},expression:"form.permissions"}},[_c('el-checkbox',{attrs:{"label":"admin"}}),_c('el-checkbox',{attrs:{"label":"editor"}})],1)],1)],1),_c('div',{staticClass:"dialog-footer",attrs:{"slot":"footer"},slot:"footer"},[_c('el-button',{on:{"click":_vm.close}},[_vm._v("取 消")]),_c('el-button',{attrs:{"type":"primary"},on:{"click":_vm.save}},[_vm._v("确 定")])],1)],1)}
var staticRenderFns = []


// EXTERNAL MODULE: ./src/api/userManagement.js
var userManagement = __webpack_require__(36386);
;// CONCATENATED MODULE: ./node_modules/.pnpm/babel-loader@10.1.1_@babel+core@7.29.7_supports-color@8.1.1__@rspack+core@2.3.7_webpack_b1224a16e3de6b2c0e34dfa9a8882e3d/node_modules/babel-loader/lib/index.js??clonedRuleSet-1[0].rules[0].use!./node_modules/.pnpm/vue-loader@15.9.8_@vue+compiler-sfc@3.5.44_css-loader@7.1.5_@rspack+core@2.3.7_webpack@_cd471a4d19dbb5ed8e73029219520e8c/node_modules/vue-loader/lib/index.js??vue-loader-options!./src/views/personnelManagement/userManagement/components/UserManagementEdit.vue?vue&type=script&lang=js&
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//


/* export default */ var UserManagementEditvue_type_script_lang_js_ = ({
  name: 'UserManagementEdit',
  data() {
    return {
      form: {
        username: '',
        password: '',
        email: '',
        permissions: []
      },
      rules: {
        username: [{
          required: true,
          trigger: 'blur',
          message: '请输入用户名'
        }],
        password: [{
          required: true,
          trigger: 'blur',
          message: '请输入密码'
        }],
        email: [{
          required: true,
          trigger: 'blur',
          message: '请输入邮箱'
        }],
        permissions: [{
          required: true,
          trigger: 'blur',
          message: '请选择权限'
        }]
      },
      title: '',
      dialogFormVisible: false
    };
  },
  created() {},
  methods: {
    showEdit(row) {
      if (!row) {
        this.title = '添加';
      } else {
        this.title = '编辑';
        this.form = Object.assign({}, row);
      }
      this.dialogFormVisible = true;
    },
    close() {
      this.$refs['form'].resetFields();
      this.form = this.$options.data().form;
      this.dialogFormVisible = false;
    },
    save() {
      this.$refs['form'].validate(async valid => {
        if (valid) {
          const {
            msg
          } = await userManagement.doEdit(this.form);
          this.$baseMessage(msg, 'success');
          this.$emit('fetch-data');
          this.close();
        } else {
          return false;
        }
      });
    }
  }
});
;// CONCATENATED MODULE: ./src/views/personnelManagement/userManagement/components/UserManagementEdit.vue?vue&type=script&lang=js&
 /* export default */ var components_UserManagementEditvue_type_script_lang_js_ = (UserManagementEditvue_type_script_lang_js_); 
// EXTERNAL MODULE: ./node_modules/.pnpm/vue-loader@15.9.8_@vue+compiler-sfc@3.5.44_css-loader@7.1.5_@rspack+core@2.3.7_webpack@_cd471a4d19dbb5ed8e73029219520e8c/node_modules/vue-loader/lib/runtime/componentNormalizer.js
var componentNormalizer = __webpack_require__(30677);
;// CONCATENATED MODULE: ./src/views/personnelManagement/userManagement/components/UserManagementEdit.vue





/* normalize component */
;
var component = componentNormalizer["default"](
  components_UserManagementEditvue_type_script_lang_js_,
  render,
  staticRenderFns,
  false,
  null,
  null,
  null
  
)

/* export default */ var UserManagementEdit = (component.exports);

}),

}]);