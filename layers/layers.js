var wms_layers = [];

var format_m2_road_0 = new ol.format.GeoJSON();
var features_m2_road_0 = format_m2_road_0.readFeatures(json_m2_road_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_m2_road_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_m2_road_0.addFeatures(features_m2_road_0);
var lyr_m2_road_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_m2_road_0, 
                style: style_m2_road_0,
                popuplayertitle: 'm2_road',
                interactive: true,
    title: 'm2_road<br />\
    <img src="styles/legend/m2_road_0_0.png" /> primary<br />\
    <img src="styles/legend/m2_road_0_1.png" /> secondary<br />\
    <img src="styles/legend/m2_road_0_2.png" /> tertiary<br />\
    <img src="styles/legend/m2_road_0_3.png" /> <br />' });
var format_vegetation_150725_1 = new ol.format.GeoJSON();
var features_vegetation_150725_1 = format_vegetation_150725_1.readFeatures(json_vegetation_150725_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_vegetation_150725_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_vegetation_150725_1.addFeatures(features_vegetation_150725_1);
var lyr_vegetation_150725_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_vegetation_150725_1, 
                style: style_vegetation_150725_1,
                popuplayertitle: 'vegetation_150725',
                interactive: true,
                title: '<img src="styles/legend/vegetation_150725_1.png" /> vegetation_150725'
            });
var format_buildings_150725_2 = new ol.format.GeoJSON();
var features_buildings_150725_2 = format_buildings_150725_2.readFeatures(json_buildings_150725_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_buildings_150725_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_buildings_150725_2.addFeatures(features_buildings_150725_2);
var lyr_buildings_150725_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_buildings_150725_2, 
                style: style_buildings_150725_2,
                popuplayertitle: 'buildings_150725',
                interactive: true,
    title: 'buildings_150725<br />\
    <img src="styles/legend/buildings_150725_2_0.png" /> commercial<br />\
    <img src="styles/legend/buildings_150725_2_1.png" /> mix<br />\
    <img src="styles/legend/buildings_150725_2_2.png" /> residential<br />\
    <img src="styles/legend/buildings_150725_2_3.png" /> temple<br />\
    <img src="styles/legend/buildings_150725_2_4.png" /> toilet<br />\
    <img src="styles/legend/buildings_150725_2_5.png" /> <br />' });
var format_waterbody_220725_3 = new ol.format.GeoJSON();
var features_waterbody_220725_3 = format_waterbody_220725_3.readFeatures(json_waterbody_220725_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_waterbody_220725_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_waterbody_220725_3.addFeatures(features_waterbody_220725_3);
var lyr_waterbody_220725_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_waterbody_220725_3, 
                style: style_waterbody_220725_3,
                popuplayertitle: 'waterbody_220725',
                interactive: true,
                title: '<img src="styles/legend/waterbody_220725_3.png" /> waterbody_220725'
            });
var format_road_050825_4 = new ol.format.GeoJSON();
var features_road_050825_4 = format_road_050825_4.readFeatures(json_road_050825_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_road_050825_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_road_050825_4.addFeatures(features_road_050825_4);
var lyr_road_050825_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_road_050825_4, 
                style: style_road_050825_4,
                popuplayertitle: 'road_050825',
                interactive: true,
                title: '<img src="styles/legend/road_050825_4.png" /> road_050825'
            });
var format_neighbourhood_150725_5 = new ol.format.GeoJSON();
var features_neighbourhood_150725_5 = format_neighbourhood_150725_5.readFeatures(json_neighbourhood_150725_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_neighbourhood_150725_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_neighbourhood_150725_5.addFeatures(features_neighbourhood_150725_5);
var lyr_neighbourhood_150725_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_neighbourhood_150725_5, 
                style: style_neighbourhood_150725_5,
                popuplayertitle: 'neighbourhood_150725',
                interactive: true,
                title: '<img src="styles/legend/neighbourhood_150725_5.png" /> neighbourhood_150725'
            });
var format_site2_boundary_6 = new ol.format.GeoJSON();
var features_site2_boundary_6 = format_site2_boundary_6.readFeatures(json_site2_boundary_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_site2_boundary_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_site2_boundary_6.addFeatures(features_site2_boundary_6);
var lyr_site2_boundary_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_site2_boundary_6, 
                style: style_site2_boundary_6,
                popuplayertitle: 'site2_boundary',
                interactive: true,
                title: '<img src="styles/legend/site2_boundary_6.png" /> site2_boundary'
            });

lyr_m2_road_0.setVisible(true);lyr_vegetation_150725_1.setVisible(true);lyr_buildings_150725_2.setVisible(true);lyr_waterbody_220725_3.setVisible(true);lyr_road_050825_4.setVisible(true);lyr_neighbourhood_150725_5.setVisible(true);lyr_site2_boundary_6.setVisible(true);
var layersList = [lyr_m2_road_0,lyr_vegetation_150725_1,lyr_buildings_150725_2,lyr_waterbody_220725_3,lyr_road_050825_4,lyr_neighbourhood_150725_5,lyr_site2_boundary_6];
lyr_m2_road_0.set('fieldAliases', {'ro_name': 'ro_name', 'ro_width': 'ro_width', 'ro_ml': 'ro_ml', 'ro_typo': 'ro_typo', 'fid': 'fid', });
lyr_vegetation_150725_1.set('fieldAliases', {'veg_id': 'veg_id', 'girth_rad': 'girth_rad', 'crown_rad': 'crown_rad', 'seasonal': 'seasonal', 'species': 'species', 'flaura_typ': 'flaura_typ', 'name': 'name', });
lyr_buildings_150725_2.set('fieldAliases', {'bldg_id': 'bldg_id', 'bldg_use': 'bldg_use', 'wall_ml': 'wall_ml', 'bldg_ht': 'bldg_ht', 'bldg_flr': 'bldg_flr', 'bldg_clr': 'bldg_clr', 'roof_ml': 'roof_ml', 'bldg_fp': 'bldg_fp', 'no_hh': 'no_hh', 'cool_sys': 'cool_sys', 'bldg_area': 'bldg_area', 'bldg_cond': 'bldg_cond', 'population': 'population', });
lyr_waterbody_220725_3.set('fieldAliases', {'wt_id': 'wt_id', 'width': 'width', 'type': 'type', 'wt_ed': 'wt_ed', 'area': 'area', });
lyr_road_050825_4.set('fieldAliases', {'ro_name': 'ro_name', 'ro_width': 'ro_width', 'ro_ml': 'ro_ml', 'ro_typo': 'ro_typo', 'fid': 'fid', });
lyr_neighbourhood_150725_5.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'name': 'name', 'typo': 'typo', 'area': 'area', 'no_bldg': 'no_bldg', 'pop': 'pop', 'density': 'density', });
lyr_site2_boundary_6.set('fieldAliases', {'id': 'id', 'area_name': 'area_name', });
lyr_m2_road_0.set('fieldImages', {'ro_name': 'TextEdit', 'ro_width': 'TextEdit', 'ro_ml': 'TextEdit', 'ro_typo': 'TextEdit', 'fid': 'Range', });
lyr_vegetation_150725_1.set('fieldImages', {'veg_id': 'TextEdit', 'girth_rad': 'TextEdit', 'crown_rad': 'TextEdit', 'seasonal': 'TextEdit', 'species': 'TextEdit', 'flaura_typ': 'TextEdit', 'name': 'TextEdit', });
lyr_buildings_150725_2.set('fieldImages', {'bldg_id': 'TextEdit', 'bldg_use': 'TextEdit', 'wall_ml': 'TextEdit', 'bldg_ht': 'TextEdit', 'bldg_flr': 'TextEdit', 'bldg_clr': 'TextEdit', 'roof_ml': 'TextEdit', 'bldg_fp': 'TextEdit', 'no_hh': 'TextEdit', 'cool_sys': 'TextEdit', 'bldg_area': 'TextEdit', 'bldg_cond': 'TextEdit', 'population': 'TextEdit', });
lyr_waterbody_220725_3.set('fieldImages', {'wt_id': 'TextEdit', 'width': 'TextEdit', 'type': 'TextEdit', 'wt_ed': 'TextEdit', 'area': 'TextEdit', });
lyr_road_050825_4.set('fieldImages', {'ro_name': 'TextEdit', 'ro_width': 'TextEdit', 'ro_ml': 'TextEdit', 'ro_typo': 'TextEdit', 'fid': 'Range', });
lyr_neighbourhood_150725_5.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'name': 'TextEdit', 'typo': 'TextEdit', 'area': 'TextEdit', 'no_bldg': 'TextEdit', 'pop': 'TextEdit', 'density': 'TextEdit', });
lyr_site2_boundary_6.set('fieldImages', {'id': 'TextEdit', 'area_name': 'TextEdit', });
lyr_m2_road_0.set('fieldLabels', {'ro_name': 'no label', 'ro_width': 'no label', 'ro_ml': 'no label', 'ro_typo': 'no label', 'fid': 'no label', });
lyr_vegetation_150725_1.set('fieldLabels', {'veg_id': 'no label', 'girth_rad': 'no label', 'crown_rad': 'no label', 'seasonal': 'no label', 'species': 'no label', 'flaura_typ': 'no label', 'name': 'no label', });
lyr_buildings_150725_2.set('fieldLabels', {'bldg_id': 'no label', 'bldg_use': 'no label', 'wall_ml': 'no label', 'bldg_ht': 'no label', 'bldg_flr': 'no label', 'bldg_clr': 'no label', 'roof_ml': 'no label', 'bldg_fp': 'no label', 'no_hh': 'no label', 'cool_sys': 'no label', 'bldg_area': 'no label', 'bldg_cond': 'no label', 'population': 'no label', });
lyr_waterbody_220725_3.set('fieldLabels', {'wt_id': 'no label', 'width': 'no label', 'type': 'no label', 'wt_ed': 'no label', 'area': 'no label', });
lyr_road_050825_4.set('fieldLabels', {'ro_name': 'no label', 'ro_width': 'no label', 'ro_ml': 'no label', 'ro_typo': 'no label', 'fid': 'no label', });
lyr_neighbourhood_150725_5.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'name': 'no label', 'typo': 'no label', 'area': 'no label', 'no_bldg': 'no label', 'pop': 'no label', 'density': 'no label', });
lyr_site2_boundary_6.set('fieldLabels', {'id': 'no label', 'area_name': 'no label', });
lyr_site2_boundary_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});