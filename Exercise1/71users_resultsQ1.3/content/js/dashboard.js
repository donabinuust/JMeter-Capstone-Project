/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 100.0, "KoPercent": 0.0};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.8421361502347418, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.4859154929577465, 500, 1500, "Logout and navigate back to Home Page"], "isController": false}, {"data": [0.0, 500, 1500, "Test"], "isController": true}, {"data": [0.9647887323943662, 500, 1500, "Logout and navigate back to Home Page-0"], "isController": false}, {"data": [0.9929577464788732, 500, 1500, "Logout and navigate back to Home Page-2"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-1"], "isController": false}, {"data": [0.9859154929577465, 500, 1500, "Logout and navigate back to Home Page-4"], "isController": false}, {"data": [0.0, 500, 1500, "Home Page"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-3"], "isController": false}, {"data": [0.971830985915493, 500, 1500, "Choose flight-3"], "isController": false}, {"data": [0.9859154929577465, 500, 1500, "Choose flight-2"], "isController": false}, {"data": [0.9929577464788732, 500, 1500, "Logout and navigate back to Home Page-5"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-1"], "isController": false}, {"data": [0.8943661971830986, 500, 1500, "Choose flight-0"], "isController": false}, {"data": [0.9507042253521126, 500, 1500, "Home Page-3"], "isController": false}, {"data": [0.5, 500, 1500, "Home Page-4"], "isController": false}, {"data": [0.4788732394366197, 500, 1500, "Select source and destination"], "isController": false}, {"data": [1.0, 500, 1500, "Home Page-1"], "isController": false}, {"data": [0.9929577464788732, 500, 1500, "Choose flight-5"], "isController": false}, {"data": [0.9577464788732394, 500, 1500, "Home Page-2"], "isController": false}, {"data": [0.9929577464788732, 500, 1500, "Choose flight-4"], "isController": false}, {"data": [0.4859154929577465, 500, 1500, "Home Page-0"], "isController": false}, {"data": [0.49295774647887325, 500, 1500, "Personal Information & Buy tickets"], "isController": false}, {"data": [0.9788732394366197, 500, 1500, "Personal Information & Buy tickets-3"], "isController": false}, {"data": [0.9929577464788732, 500, 1500, "Personal Information & Buy tickets-2"], "isController": false}, {"data": [0.9859154929577465, 500, 1500, "Personal Information & Buy tickets-5"], "isController": false}, {"data": [0.9859154929577465, 500, 1500, "Personal Information & Buy tickets-4"], "isController": false}, {"data": [0.9507042253521126, 500, 1500, "Home Page-5"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-1"], "isController": false}, {"data": [0.9647887323943662, 500, 1500, "Personal Information & Buy tickets-0"], "isController": false}, {"data": [0.9859154929577465, 500, 1500, "Select source and destination-4"], "isController": false}, {"data": [0.9788732394366197, 500, 1500, "Select source and destination-3"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-2"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-1"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-5"], "isController": false}, {"data": [0.8873239436619719, 500, 1500, "Select source and destination-0"], "isController": false}, {"data": [0.4788732394366197, 500, 1500, "Choose flight"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 2485, 0, 0.0, 415.4482897384302, 8, 4555, 262.0, 781.0, 1096.0, 2512.119999999999, 201.3939541291839, 3556.8487747183726, 291.6198131939379], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Logout and navigate back to Home Page", 71, 0, 0.0, 719.887323943662, 583, 4555, 620.0, 808.5999999999998, 1035.7999999999993, 4555.0, 9.573894282632146, 53.48957806600593, 46.87842376281014], "isController": false}, {"data": ["Test", 71, 0, 0.0, 5396.816901408454, 4390, 11782, 5237.0, 6125.8, 6358.8, 11782.0, 6.004228329809725, 1855.7275700317125, 152.14785940803384], "isController": true}, {"data": ["Logout and navigate back to Home Page-0", 71, 0, 0.0, 406.4647887323944, 323, 2095, 351.0, 434.4, 563.3999999999975, 2095.0, 14.326069410815174, 66.55186737035916, 10.436765410613397], "isController": false}, {"data": ["Logout and navigate back to Home Page-2", 71, 0, 0.0, 265.02816901408454, 242, 520, 257.0, 270.6, 301.5999999999994, 520.0, 14.612060094669685, 2.511447828771352, 12.21476898538794], "isController": false}, {"data": ["Logout and navigate back to Home Page-1", 71, 0, 0.0, 12.084507042253524, 8, 33, 11.0, 16.799999999999997, 19.39999999999999, 33.0, 15.341400172860848, 3.895277387640449, 12.554778657087294], "isController": false}, {"data": ["Logout and navigate back to Home Page-4", 71, 0, 0.0, 291.70422535211264, 244, 2459, 257.0, 268.0, 303.2, 2459.0, 10.046695910570255, 1.7376925764114899, 8.418032315692656], "isController": false}, {"data": ["Home Page", 71, 0, 0.0, 2373.971830985916, 1734, 3237, 2414.0, 2768.0, 2941.1999999999985, 3237.0, 21.913580246913583, 6164.074254918981, 98.78231095679011], "isController": false}, {"data": ["Logout and navigate back to Home Page-3", 71, 0, 0.0, 255.53521126760563, 243, 276, 255.0, 264.0, 271.4, 276.0, 14.618077002264771, 2.512481984764258, 12.248349675725756], "isController": false}, {"data": ["Choose flight-3", 71, 0, 0.0, 283.7323943661972, 243, 1170, 258.0, 269.8, 551.9999999999999, 1170.0, 47.30179880079947, 8.1325991005996, 41.897198742505], "isController": false}, {"data": ["Choose flight-2", 71, 0, 0.0, 280.32394366197184, 243, 1064, 259.0, 271.0, 379.3999999999984, 1064.0, 47.20744680851064, 8.116377160904255, 41.721425157912236], "isController": false}, {"data": ["Logout and navigate back to Home Page-5", 71, 0, 0.0, 260.05633802816897, 244, 687, 254.0, 261.8, 265.2, 687.0, 14.600041126876413, 2.495124216018918, 12.233237584824181], "isController": false}, {"data": ["Choose flight-1", 71, 0, 0.0, 16.73239436619718, 8, 321, 11.0, 20.0, 22.199999999999974, 321.0, 56.70926517571885, 14.398836861022364, 49.122185752795524], "isController": false}, {"data": ["Choose flight-0", 71, 0, 0.0, 438.69014084507035, 328, 905, 389.0, 653.4, 687.3999999999999, 905.0, 44.5699937225361, 292.27540901600753, 39.31690893753923], "isController": false}, {"data": ["Home Page-3", 71, 0, 0.0, 413.4366197183098, 285, 845, 384.0, 512.1999999999997, 796.9999999999998, 845.0, 41.23112659698025, 1589.9753193960512, 31.044139263937282], "isController": false}, {"data": ["Home Page-4", 71, 0, 0.0, 707.2816901408452, 502, 1375, 682.0, 857.4, 925.3999999999995, 1375.0, 32.40529438612506, 4011.642532662027, 24.367262380191693], "isController": false}, {"data": ["Select source and destination", 71, 0, 0.0, 805.887323943662, 606, 1819, 745.0, 1030.5999999999997, 1525.5999999999988, 1819.0, 38.75545851528384, 314.20951743313316, 203.18736780158295], "isController": false}, {"data": ["Home Page-1", 71, 0, 0.0, 69.78873239436624, 40, 493, 55.0, 95.8, 122.99999999999979, 493.0, 50.46197583511016, 4138.522649031627, 38.832067341862114], "isController": false}, {"data": ["Choose flight-5", 71, 0, 0.0, 267.3098591549296, 243, 1180, 253.0, 262.0, 273.39999999999986, 1180.0, 47.61904761904761, 8.138020833333332, 42.178199404761905], "isController": false}, {"data": ["Home Page-2", 71, 0, 0.0, 376.90140845070425, 281, 1458, 308.0, 411.4, 789.1999999999995, 1458.0, 33.270852858481724, 941.6236198160732, 24.985630711105905], "isController": false}, {"data": ["Choose flight-4", 71, 0, 0.0, 270.5492957746481, 245, 636, 255.0, 275.0, 462.99999999999994, 636.0, 47.33333333333333, 8.184244791666666, 41.925130208333336], "isController": false}, {"data": ["Home Page-0", 71, 0, 0.0, 1079.2535211267605, 871, 2342, 1055.0, 1166.6, 1248.7999999999995, 2342.0, 30.04655099449852, 139.58479356220906, 21.88938187685146], "isController": false}, {"data": ["Personal Information & Buy tickets", 71, 0, 0.0, 716.8309859154929, 589, 2300, 633.0, 927.1999999999999, 1215.1999999999994, 2300.0, 20.29731275014294, 133.68241673813606, 109.67958252930245], "isController": false}, {"data": ["Personal Information & Buy tickets-3", 71, 0, 0.0, 281.18309859154925, 242, 890, 256.0, 267.0, 519.9999999999994, 890.0, 34.94094488188976, 6.005474901574803, 30.948668953001967], "isController": false}, {"data": ["Personal Information & Buy tickets-2", 71, 0, 0.0, 275.9154929577466, 244, 1335, 257.0, 268.0, 285.5999999999998, 1335.0, 22.771007055805, 3.9175252565747276, 20.124766978030788], "isController": false}, {"data": ["Personal Information & Buy tickets-5", 71, 0, 0.0, 265.7605633802817, 244, 594, 253.0, 264.8, 357.79999999999836, 594.0, 34.94094488188976, 5.971352885088582, 30.948668953001967], "isController": false}, {"data": ["Personal Information & Buy tickets-4", 71, 0, 0.0, 267.0281690140845, 244, 565, 256.0, 267.0, 353.5999999999982, 565.0, 30.22562792677735, 5.22787289804172, 26.772113798424858], "isController": false}, {"data": ["Home Page-5", 71, 0, 0.0, 368.8169014084508, 253, 831, 338.0, 497.59999999999997, 738.9999999999991, 831.0, 44.23676012461059, 175.69424162772586, 33.3503699376947], "isController": false}, {"data": ["Personal Information & Buy tickets-1", 71, 0, 0.0, 12.042253521126758, 9, 21, 11.0, 16.799999999999997, 20.0, 21.0, 39.37881308929562, 9.998526760953967, 34.11035860371603], "isController": false}, {"data": ["Personal Information & Buy tickets-0", 71, 0, 0.0, 393.7887323943662, 325, 995, 362.0, 441.6, 568.7999999999995, 995.0, 32.855159648310966, 185.45197535863025, 32.73766485423415], "isController": false}, {"data": ["Select source and destination-4", 71, 0, 0.0, 278.87323943661977, 243, 1346, 256.0, 267.8, 316.99999999999983, 1346.0, 48.102981029810294, 8.314675431910569, 42.60683964261518], "isController": false}, {"data": ["Select source and destination-3", 71, 0, 0.0, 290.11267605633793, 244, 1246, 256.0, 288.2, 503.7999999999978, 1246.0, 49.85955056179775, 8.569610252808989, 44.1627073823736], "isController": false}, {"data": ["Select source and destination-2", 71, 0, 0.0, 258.830985915493, 244, 362, 254.0, 270.8, 275.79999999999995, 362.0, 50.10585744530699, 8.611944248412138, 44.2830087773465], "isController": false}, {"data": ["Select source and destination-1", 71, 0, 0.0, 17.8169014084507, 9, 321, 11.0, 20.0, 25.799999999999983, 321.0, 60.27164685908319, 15.303347835314092, 52.20795973047539], "isController": false}, {"data": ["Select source and destination-5", 71, 0, 0.0, 262.18309859154925, 244, 328, 255.0, 309.0, 319.99999999999994, 328.0, 49.47735191637631, 8.455602134146341, 43.824177918118465], "isController": false}, {"data": ["Select source and destination-0", 71, 0, 0.0, 476.6901408450705, 336, 1513, 463.0, 554.1999999999999, 628.1999999999997, 1513.0, 46.67981591058514, 334.5115004520053, 39.004715236686394], "isController": false}, {"data": ["Choose flight", 71, 0, 0.0, 780.1971830985918, 582, 1597, 708.0, 1083.3999999999996, 1489.7999999999995, 1597.0, 38.17204301075269, 286.26144573252685, 201.90587197580643], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": []}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 2485, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
