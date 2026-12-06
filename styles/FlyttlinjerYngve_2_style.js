var size = 0;
var placement = 'point';

var style_FlyttlinjerYngve_2 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("");
    var labelFont = "13.0px \'Open Sans\', sans-serif";
    var labelFill = "#323232";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = 'center';
    var offsetX = 0;
    var offsetY = -10;
    var overflow = false;
    var repeat = 0;
    var placement = 'line';
    if (exp_label_FlyttlinjerYngve_2_eval_expression(context) !== null) {
        labelText = String(exp_label_FlyttlinjerYngve_2_eval_expression(context));
    }
    var style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(105,142,231,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 1.9}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];

    return style;
};
