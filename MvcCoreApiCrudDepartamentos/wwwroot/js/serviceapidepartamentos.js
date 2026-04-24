let url = "https://apicorecruddepartamentospaco.azurewebsites.net/";
function getDepartamentosAsync(callBack) {
    let request = "api/departamentos";
    $.ajax({
        url: url + request,
        type: "GET",
        dataType: "json",
        success: function (data) {
            console.log("Leyendo...");
            callBack(data);
        }
    })
}

function convertDeptToJson(id, nombre, localidad) {
    let dept = new Object();
    dept.idDepartamento = id;
    dept.nombre = nombre;
    dept.localidad = localidad;
    var json = JSON.stringify(dept);
    return json;
}

function createDepartamentoAsync(id, nombre, localidad, callBack)
{
    var json = convertDeptToJson(id, nombre, localidad);
    var request = "api/departamentos";
    $.ajax({
        url: url + request,
        type: "POST",
        data: json,
        contentType: "application/json",
        success: function (data) {
            console.log("Insertado");
            callBack();
        }
    })
}

function updateDepartamentoAsync(id, nombre, localidad, callBack) {
    var json = convertDeptToJson(id, nombre, localidad);
    var request = "api/departamentos";
    $.ajax({
        url: url + request,
        type: "PUT",
        data: json,
        contentType: "application/json",
        success: function (data) {
            console.log("Updated");
            callBack();
        }
    })
}

function deleteDepartamentoAsync(id, callBack)
{
    let request = "api/departamentos/" + id;
    $.ajax({
        url: url + request,
        type: "DELETE",
        success: function (data) {
            console.log("delete");
            callBack();
        }
    })
}