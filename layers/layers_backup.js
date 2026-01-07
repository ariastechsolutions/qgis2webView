var wms_layers = [];


        var lyr_ESRISatellite_0 = new ol.layer.Tile({
            'title': 'ESRI Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var lyr_FilledDEm_24_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'FilledDEm_24<br />\
    <img src="styles/legend/FilledDEm_24_1_0.png" /> -1.0722<br />\
    <img src="styles/legend/FilledDEm_24_1_1.png" /> 10.4138<br />\
    <img src="styles/legend/FilledDEm_24_1_2.png" /> 21.8999<br />\
    <img src="styles/legend/FilledDEm_24_1_3.png" /> 33.3859<br />\
    <img src="styles/legend/FilledDEm_24_1_4.png" /> 44.8720<br />\
    <img src="styles/legend/FilledDEm_24_1_5.png" /> 56.3580<br />\
    <img src="styles/legend/FilledDEm_24_1_6.png" /> 67.8441<br />\
    <img src="styles/legend/FilledDEm_24_1_7.png" /> 78.4466<br />\
    <img src="styles/legend/FilledDEm_24_1_8.png" /> 87.2820<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/FilledDEm_24_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-1029639.950966, 3800898.761992, -1025784.119528, 3804754.190907]
        })
    });
var lyr_lowered_bridge_raster_3_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'lowered_bridge_raster_3<br />\
    <img src="styles/legend/lowered_bridge_raster_3_2_0.png" /> -1.07568<br />\
    <img src="styles/legend/lowered_bridge_raster_3_2_1.png" /> 87.282<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/lowered_bridge_raster_3_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-1029639.950966, 3800898.761992, -1025784.119528, 3804754.190907]
        })
    });
var lyr_bridge_mask_full_3 = new ol.layer.Image({
        opacity: 1,
        
    title: 'bridge_mask_full<br />\
    <img src="styles/legend/bridge_mask_full_3_0.png" /> 1<br />\
    <img src="styles/legend/bridge_mask_full_3_1.png" /> 1<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/bridge_mask_full_3.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-1029639.950966, 3800898.761992, -1025784.119528, 3804754.190907]
        })
    });
var lyr_dem_with_gaps2_4 = new ol.layer.Image({
        opacity: 1,
        
    title: 'dem_with_gaps2<br />\
    <img src="styles/legend/dem_with_gaps2_4_0.png" /> 0.7570<br />\
    <img src="styles/legend/dem_with_gaps2_4_1.png" /> 10.9900<br />\
    <img src="styles/legend/dem_with_gaps2_4_2.png" /> 21.2230<br />\
    <img src="styles/legend/dem_with_gaps2_4_3.png" /> 31.4560<br />\
    <img src="styles/legend/dem_with_gaps2_4_4.png" /> 41.6890<br />\
    <img src="styles/legend/dem_with_gaps2_4_5.png" /> 51.9220<br />\
    <img src="styles/legend/dem_with_gaps2_4_6.png" /> 62.1550<br />\
    <img src="styles/legend/dem_with_gaps2_4_7.png" /> 71.6009<br />\
    <img src="styles/legend/dem_with_gaps2_4_8.png" /> 79.4724<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/dem_with_gaps2_4.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-1029639.950966, 3800898.761992, -1025784.119528, 3804754.190907]
        })
    });
var format_river_5 = new ol.format.GeoJSON();
var features_river_5 = format_river_5.readFeatures(json_river_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_river_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_river_5.addFeatures(features_river_5);
var lyr_river_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_river_5, 
                style: style_river_5,
                popuplayertitle: 'river',
                interactive: true,
                title: '<img src="styles/legend/river_5.png" /> river'
            });
var group_reference = new ol.layer.Group({
                                layers: [lyr_lowered_bridge_raster_3_2,lyr_bridge_mask_full_3,lyr_dem_with_gaps2_4,lyr_river_5,],
                                fold: 'open',
                                title: 'reference'});

lyr_ESRISatellite_0.setVisible(true);lyr_FilledDEm_24_1.setVisible(true);lyr_lowered_bridge_raster_3_2.setVisible(true);lyr_bridge_mask_full_3.setVisible(true);lyr_dem_with_gaps2_4.setVisible(true);lyr_river_5.setVisible(true);
var layersList = [lyr_ESRISatellite_0,lyr_FilledDEm_24_1,group_reference];
lyr_river_5.set('fieldAliases', {'id': 'id', });
lyr_river_5.set('fieldImages', {'id': '', });
lyr_river_5.set('fieldLabels', {'id': 'no label', });
lyr_river_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});