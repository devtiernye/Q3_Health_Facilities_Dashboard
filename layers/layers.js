var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_RecordedCases_1 = new ol.format.GeoJSON();
var features_RecordedCases_1 = format_RecordedCases_1.readFeatures(json_RecordedCases_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RecordedCases_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RecordedCases_1.addFeatures(features_RecordedCases_1);
var lyr_RecordedCases_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RecordedCases_1, 
                style: style_RecordedCases_1,
                popuplayertitle: 'Recorded Cases',
                interactive: true,
    title: 'Recorded Cases<br />\
    <img src="styles/legend/RecordedCases_1_0.png" /> 7<br />\
    <img src="styles/legend/RecordedCases_1_1.png" /> 12<br />\
    <img src="styles/legend/RecordedCases_1_2.png" /> 18<br />' });
var format_HealthFacility_2 = new ol.format.GeoJSON();
var features_HealthFacility_2 = format_HealthFacility_2.readFeatures(json_HealthFacility_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HealthFacility_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HealthFacility_2.addFeatures(features_HealthFacility_2);
var lyr_HealthFacility_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HealthFacility_2, 
                style: style_HealthFacility_2,
                popuplayertitle: 'Health Facility',
                interactive: true,
    title: 'Health Facility<br />\
    <img src="styles/legend/HealthFacility_2_0.png" /> Jirapa Hospital<br />\
    <img src="styles/legend/HealthFacility_2_1.png" /> Lawra Clinic<br />\
    <img src="styles/legend/HealthFacility_2_2.png" /> Tumu Hospital<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_RecordedCases_1.setVisible(true);lyr_HealthFacility_2.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_RecordedCases_1,lyr_HealthFacility_2];
lyr_RecordedCases_1.set('fieldAliases', {'district': 'district', 'cases': 'cases', 'severity': 'severity', });
lyr_HealthFacility_2.set('fieldAliases', {'facility': 'facility', 'cases': 'cases', 'severity': 'severity', });
lyr_RecordedCases_1.set('fieldImages', {'district': 'TextEdit', 'cases': 'Range', 'severity': 'TextEdit', });
lyr_HealthFacility_2.set('fieldImages', {'facility': 'TextEdit', 'cases': 'Range', 'severity': 'TextEdit', });
lyr_RecordedCases_1.set('fieldLabels', {'district': 'header label - always visible', 'cases': 'header label - always visible', 'severity': 'header label - always visible', });
lyr_HealthFacility_2.set('fieldLabels', {'facility': 'header label - always visible', 'cases': 'header label - always visible', 'severity': 'header label - always visible', });
lyr_HealthFacility_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});