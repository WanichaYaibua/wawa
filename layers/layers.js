var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'แผนที่ที่ไม่มีชื่อ- คาเฟ่ในเมืองพล จังหวัดขอนแก่น',
                interactive: true,
                title: '<img src="styles/legend/_1.png" /> แผนที่ที่ไม่มีชื่อ- คาเฟ่ในเมืองพล จังหวัดขอนแก่น'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr__1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr__1];
lyr__1.set('fieldAliases', {'ชื่อ': 'ชื่อ', 'คำอธิบาย': 'คำอธิบาย', });
lyr__1.set('fieldImages', {'ชื่อ': 'TextEdit', 'คำอธิบาย': 'TextEdit', });
lyr__1.set('fieldLabels', {'ชื่อ': 'no label', 'คำอธิบาย': 'no label', });
lyr__1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});