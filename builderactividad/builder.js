export class BuilderForm {
    constructor() {
        this._fields = [];
        this._list = null;
    }

    addFieldName(placeholder) {
        this._fields.push('<label>Nombre:<input name="firstName" placeholder="' + (placeholder||'') + '"></label>');
        return this;
    }

    // Mantener compatibilidad con el typo original
    addFieldLastNmae(placeholder) {
        return this.addFieldLastName(placeholder);
    }

    addFieldLastName(placeholder) {
        this._fields.push('<label>Apellido:<input name="lastName" placeholder="' + (placeholder||'') + '"></label>');
        return this;
    }

    addFieldEmail(placeholder) {
        this._fields.push('<label>Correo:<input name="email" type="email" placeholder="' + (placeholder||'') + '"></label>');
        return this;
    }

    addFieldCompany(placeholder) {
        this._fields.push('<label>Empresa:<input name="company" placeholder="' + (placeholder||'') + '"></label>');
        return this;
    }

    addFieldPhone(placeholder) {
        this._fields.push('<label>Teléfono:<input name="phone" type="tel" placeholder="' + (placeholder||'') + '"></label>');
        return this;
    }

    addFieldAddress(placeholder) {
        this._fields.push('<label>Dirección:<input name="address" placeholder="' + (placeholder||'') + '"></label>');
        return this;
    }

    addFieldCountries(list) {
        var countries = Array.isArray(list) && list.length ? list : ["México", "España", "Argentina", "Chile", "Colombia"];
        var html = '<label>País:<select name="country">';
        countries.forEach(function(c){ html += '<option>' + c + '</option>'; });
        html += '</select></label>';
        this._fields.push(html);
        return this;
    }

    addList(list) {
        if (Array.isArray(list)) this._list = list.slice();
        return this;
    }

    build() {
        var html = '<form class="generated-form">';
        html += this._fields.join('');
        if (this._list) {
            html += '<label>Lista:<select name="items">';
            this._list.forEach(function(item) {
                html += '<option>' + item + '</option>';
            });
            html += '</select></label>';
        }
        html += '<div><button type="submit">Enviar</button></div>';
        html += '</form>';
        return html;
    }
}
