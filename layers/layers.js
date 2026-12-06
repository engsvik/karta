var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_FlyttlinjerSara_1 = new ol.format.GeoJSON();
var features_FlyttlinjerSara_1 = format_FlyttlinjerSara_1.readFeatures(json_FlyttlinjerSara_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FlyttlinjerSara_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FlyttlinjerSara_1.addFeatures(features_FlyttlinjerSara_1);
var lyr_FlyttlinjerSara_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FlyttlinjerSara_1, 
                style: style_FlyttlinjerSara_1,
                popuplayertitle: 'Flyttlinjer Sara',
                interactive: true,
                title: '<img src="styles/legend/FlyttlinjerSara_1.png" /> Flyttlinjer Sara'
            });
var format_FlyttlinjerYngve_2 = new ol.format.GeoJSON();
var features_FlyttlinjerYngve_2 = format_FlyttlinjerYngve_2.readFeatures(json_FlyttlinjerYngve_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FlyttlinjerYngve_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FlyttlinjerYngve_2.addFeatures(features_FlyttlinjerYngve_2);
var lyr_FlyttlinjerYngve_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FlyttlinjerYngve_2, 
                style: style_FlyttlinjerYngve_2,
                popuplayertitle: 'Flyttlinjer Yngve',
                interactive: true,
                title: '<img src="styles/legend/FlyttlinjerYngve_2.png" /> Flyttlinjer Yngve'
            });
var format_slaktkartasara_fodelseplatser_3 = new ol.format.GeoJSON();
var features_slaktkartasara_fodelseplatser_3 = format_slaktkartasara_fodelseplatser_3.readFeatures(json_slaktkartasara_fodelseplatser_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_slaktkartasara_fodelseplatser_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_slaktkartasara_fodelseplatser_3.addFeatures(features_slaktkartasara_fodelseplatser_3);
cluster_slaktkartasara_fodelseplatser_3 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_slaktkartasara_fodelseplatser_3
});
var lyr_slaktkartasara_fodelseplatser_3 = new ol.layer.Vector({
                declutter: false,
                source:cluster_slaktkartasara_fodelseplatser_3, 
                style: style_slaktkartasara_fodelseplatser_3,
                popuplayertitle: 'slaktkarta — sara_fodelseplatser',
                interactive: true,
                title: '<img src="styles/legend/slaktkartasara_fodelseplatser_3.png" /> slaktkarta — sara_fodelseplatser'
            });
var format_slaktkartayngve_fodelseplatser_4 = new ol.format.GeoJSON();
var features_slaktkartayngve_fodelseplatser_4 = format_slaktkartayngve_fodelseplatser_4.readFeatures(json_slaktkartayngve_fodelseplatser_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_slaktkartayngve_fodelseplatser_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_slaktkartayngve_fodelseplatser_4.addFeatures(features_slaktkartayngve_fodelseplatser_4);
cluster_slaktkartayngve_fodelseplatser_4 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_slaktkartayngve_fodelseplatser_4
});
var lyr_slaktkartayngve_fodelseplatser_4 = new ol.layer.Vector({
                declutter: false,
                source:cluster_slaktkartayngve_fodelseplatser_4, 
                style: style_slaktkartayngve_fodelseplatser_4,
                popuplayertitle: 'slaktkarta — yngve_fodelseplatser',
                interactive: true,
                title: '<img src="styles/legend/slaktkartayngve_fodelseplatser_4.png" /> slaktkarta — yngve_fodelseplatser'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_FlyttlinjerSara_1.setVisible(true);lyr_FlyttlinjerYngve_2.setVisible(true);lyr_slaktkartasara_fodelseplatser_3.setVisible(true);lyr_slaktkartayngve_fodelseplatser_4.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_FlyttlinjerSara_1,lyr_FlyttlinjerYngve_2,lyr_slaktkartasara_fodelseplatser_3,lyr_slaktkartayngve_fodelseplatser_4];
lyr_FlyttlinjerSara_1.set('fieldAliases', {'fid': 'fid', 'Från': 'Från', 'Till': 'Till', 'År': 'År', 'Relation': 'Relation', });
lyr_FlyttlinjerYngve_2.set('fieldAliases', {'fid': 'fid', 'År': 'År', 'Relation': 'Relation', });
lyr_slaktkartasara_fodelseplatser_3.set('fieldAliases', {'fid': 'fid', 'Ana_ID': 'Ana_ID', 'Namn': 'Namn', 'Linje': 'Linje', 'Relation': 'Relation', 'Händelse': 'Händelse', 'Datum_text': 'Född', 'År': 'År', 'Platsnamn': 'Platsnamn', 'Socken': 'Socken', 'Län': 'Län', 'Latitud': 'Latitud', 'Longitud': 'Longitud', 'Beskrivning': 'Beskrivning', 'Kalla_URL': 'Kalla_URL', 'datum_html': 'datum_html', });
lyr_slaktkartayngve_fodelseplatser_4.set('fieldAliases', {'fid': 'fid', 'Ana_ID': 'Ana_ID', 'Namn': 'Namn', 'Linje': 'Linje', 'Relation': 'Relation', 'Händelse': 'Händelse', 'Datum_text': 'Född', 'År': 'År', 'Platsnamn': 'Platsnamn', 'Socken': 'Socken', 'Län': 'Län', 'Latitud': 'Latitud', 'Longitud': 'Longitud', 'Beskrivning': 'Beskrivning', 'Kalla_URL': 'Kalla_URL', 'datum_html': 'datum_html', });
lyr_FlyttlinjerSara_1.set('fieldImages', {'fid': 'TextEdit', 'Från': 'TextEdit', 'Till': 'TextEdit', 'År': 'TextEdit', 'Relation': 'TextEdit', });
lyr_FlyttlinjerYngve_2.set('fieldImages', {'fid': 'TextEdit', 'År': 'TextEdit', 'Relation': 'TextEdit', });
lyr_slaktkartasara_fodelseplatser_3.set('fieldImages', {'fid': 'TextEdit', 'Ana_ID': 'TextEdit', 'Namn': 'TextEdit', 'Linje': 'TextEdit', 'Relation': 'TextEdit', 'Händelse': 'TextEdit', 'Datum_text': 'TextEdit', 'År': 'TextEdit', 'Platsnamn': 'TextEdit', 'Socken': 'TextEdit', 'Län': 'TextEdit', 'Latitud': 'TextEdit', 'Longitud': 'TextEdit', 'Beskrivning': 'TextEdit', 'Kalla_URL': 'TextEdit', 'datum_html': 'TextEdit', });
lyr_slaktkartayngve_fodelseplatser_4.set('fieldImages', {'fid': 'TextEdit', 'Ana_ID': 'TextEdit', 'Namn': 'TextEdit', 'Linje': 'TextEdit', 'Relation': 'TextEdit', 'Händelse': 'TextEdit', 'Datum_text': 'TextEdit', 'År': 'TextEdit', 'Platsnamn': 'TextEdit', 'Socken': 'TextEdit', 'Län': 'TextEdit', 'Latitud': 'TextEdit', 'Longitud': 'TextEdit', 'Beskrivning': 'TextEdit', 'Kalla_URL': 'TextEdit', 'datum_html': 'TextEdit', });
lyr_FlyttlinjerSara_1.set('fieldLabels', {'fid': 'hidden field', 'Från': 'hidden field', 'Till': 'hidden field', 'År': 'hidden field', 'Relation': 'hidden field', 'Beskrivning_html': 'no label', });
lyr_FlyttlinjerYngve_2.set('fieldLabels', {'fid': 'hidden field', 'År': 'hidden field', 'Relation': 'hidden field', 'Beskrivning_html': 'no label', });
lyr_slaktkartasara_fodelseplatser_3.set('fieldLabels', {'fid': 'hidden field', 'Ana_ID': 'hidden field', 'Namn': 'no label', 'Linje': 'hidden field', 'Relation': 'no label', 'Händelse': 'no label', 'Datum_text': 'hidden field', 'År': 'hidden field', 'Platsnamn': 'no label', 'Socken': 'no label', 'Län': 'hidden field', 'Latitud': 'hidden field', 'Longitud': 'hidden field', 'Beskrivning': 'no label', 'Kalla_URL': 'hidden field', 'datum_html': 'hidden field', });
lyr_slaktkartayngve_fodelseplatser_4.set('fieldLabels', {'fid': 'hidden field', 'Ana_ID': 'hidden field', 'Namn': 'no label', 'Linje': 'hidden field', 'Relation': 'no label', 'Händelse': 'no label', 'Datum_text': 'hidden field', 'År': 'hidden field', 'Platsnamn': 'no label', 'Socken': 'no label', 'Län': 'hidden field', 'Latitud': 'hidden field', 'Longitud': 'hidden field', 'Beskrivning': 'no label', 'Kalla_URL': 'hidden field', 'datum_html': 'hidden field', });
lyr_slaktkartayngve_fodelseplatser_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
