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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.8393055555555555, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.5, 500, 1500, "Logout and navigate back to Home Page"], "isController": false}, {"data": [0.0, 500, 1500, "Test"], "isController": true}, {"data": [0.975, 500, 1500, "Logout and navigate back to Home Page-0"], "isController": false}, {"data": [0.99, 500, 1500, "Logout and navigate back to Home Page-2"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-1"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-4"], "isController": false}, {"data": [0.0, 500, 1500, "Home Page"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-3"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-3"], "isController": false}, {"data": [0.995, 500, 1500, "Choose flight-2"], "isController": false}, {"data": [0.985, 500, 1500, "Logout and navigate back to Home Page-5"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-1"], "isController": false}, {"data": [0.905, 500, 1500, "Choose flight-0"], "isController": false}, {"data": [0.94, 500, 1500, "Home Page-3"], "isController": false}, {"data": [0.495, 500, 1500, "Home Page-4"], "isController": false}, {"data": [0.48, 500, 1500, "Select source and destination"], "isController": false}, {"data": [0.96, 500, 1500, "Home Page-1"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-5"], "isController": false}, {"data": [0.96, 500, 1500, "Home Page-2"], "isController": false}, {"data": [0.99, 500, 1500, "Choose flight-4"], "isController": false}, {"data": [0.435, 500, 1500, "Home Page-0"], "isController": false}, {"data": [0.5, 500, 1500, "Personal Information & Buy tickets"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-3"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-2"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-5"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-4"], "isController": false}, {"data": [0.955, 500, 1500, "Home Page-5"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-1"], "isController": false}, {"data": [0.985, 500, 1500, "Personal Information & Buy tickets-0"], "isController": false}, {"data": [0.98, 500, 1500, "Select source and destination-4"], "isController": false}, {"data": [0.995, 500, 1500, "Select source and destination-3"], "isController": false}, {"data": [0.98, 500, 1500, "Select source and destination-2"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-1"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-5"], "isController": false}, {"data": [0.72, 500, 1500, "Select source and destination-0"], "isController": false}, {"data": [0.49, 500, 1500, "Choose flight"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 3500, 0, 0.0, 425.6968571428584, 8, 3340, 261.0, 766.9000000000001, 1257.0, 2786.9799999999996, 471.1266657692825, 8320.635347960695, 682.1945668999865], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Logout and navigate back to Home Page", 100, 0, 0.0, 653.5400000000002, 583, 1147, 622.0, 772.0000000000003, 912.2499999999998, 1146.0099999999995, 47.370914258645186, 264.66462873045947, 231.95094149692088], "isController": false}, {"data": ["Test", 100, 0, 0.0, 5527.590000000002, 4422, 7053, 5529.5, 6159.3, 6491.199999999999, 7052.87, 14.056789429294348, 4344.531908912005, 356.20069141833005], "isController": true}, {"data": ["Logout and navigate back to Home Page-0", 100, 0, 0.0, 371.38999999999993, 324, 571, 354.5, 431.8, 510.49999999999943, 570.9499999999999, 54.17118093174431, 251.65264423076923, 39.46455173347779], "isController": false}, {"data": ["Logout and navigate back to Home Page-2", 100, 0, 0.0, 267.2299999999999, 245, 744, 256.0, 268.0, 273.9, 742.3099999999991, 56.81818181818181, 9.765625, 47.49644886363637], "isController": false}, {"data": ["Logout and navigate back to Home Page-1", 100, 0, 0.0, 13.230000000000002, 9, 26, 12.0, 19.0, 20.0, 25.97999999999999, 66.18133686300463, 16.80385506287227, 54.16011747187294], "isController": false}, {"data": ["Logout and navigate back to Home Page-4", 100, 0, 0.0, 253.72000000000003, 245, 267, 254.0, 261.9, 264.0, 266.98, 57.17552887364208, 9.887346340766152, 47.906839622641506], "isController": false}, {"data": ["Home Page", 100, 0, 0.0, 2634.68, 1686, 3340, 2580.0, 3128.3, 3167.2, 3339.1499999999996, 29.524653085326246, 8304.995432905225, 133.09160023619722], "isController": false}, {"data": ["Logout and navigate back to Home Page-3", 100, 0, 0.0, 256.9899999999999, 243, 276, 257.0, 265.9, 269.79999999999995, 275.96999999999997, 57.04506560182544, 9.80684897318882, 47.797525670279526], "isController": false}, {"data": ["Choose flight-3", 100, 0, 0.0, 256.6099999999999, 244, 313, 256.0, 266.0, 270.9, 312.81999999999994, 55.89714924538849, 9.607322526551146, 49.51046324762437], "isController": false}, {"data": ["Choose flight-2", 100, 0, 0.0, 260.68000000000006, 243, 505, 258.0, 267.9, 272.95, 502.71999999999883, 56.21135469364812, 9.66132658797077, 49.67898046655424], "isController": false}, {"data": ["Logout and navigate back to Home Page-5", 100, 0, 0.0, 262.2699999999999, 243, 558, 253.0, 259.0, 276.39999999999986, 558.0, 57.01254275940707, 9.745581527936146, 47.77027508551881], "isController": false}, {"data": ["Choose flight-1", 100, 0, 0.0, 13.51, 8, 29, 12.0, 20.0, 22.899999999999977, 28.97999999999999, 65.14657980456026, 16.54112377850163, 56.43067996742671], "isController": false}, {"data": ["Choose flight-0", 100, 0, 0.0, 456.03999999999985, 329, 1475, 384.0, 708.4000000000002, 851.9, 1472.679999999999, 53.418803418803414, 350.3084101228632, 47.12227063301282], "isController": false}, {"data": ["Home Page-3", 100, 0, 0.0, 438.86999999999995, 280, 1479, 391.0, 558.8000000000002, 808.7499999999995, 1477.5299999999993, 46.90431519699812, 1808.7494869840525, 35.3156513836773], "isController": false}, {"data": ["Home Page-4", 100, 0, 0.0, 704.3599999999998, 493, 1696, 677.0, 860.8000000000001, 962.9999999999998, 1695.8999999999999, 44.228217602830604, 5475.275389761167, 33.257546439628484], "isController": false}, {"data": ["Select source and destination", 100, 0, 0.0, 854.8199999999996, 600, 2094, 814.0, 1082.5000000000002, 1283.0499999999986, 2089.9599999999978, 47.370914258645186, 384.0633882046423, 248.35682141165321], "isController": false}, {"data": ["Home Page-1", 100, 0, 0.0, 144.66999999999996, 38, 1115, 62.0, 292.30000000000007, 1057.3999999999965, 1114.7399999999998, 64.5577792123951, 5294.557476597805, 49.67922853453842], "isController": false}, {"data": ["Choose flight-5", 100, 0, 0.0, 254.16000000000003, 243, 282, 254.0, 261.9, 270.84999999999997, 281.91999999999996, 56.52911249293386, 9.662945166760883, 50.07021975692482], "isController": false}, {"data": ["Home Page-2", 100, 0, 0.0, 411.62000000000006, 286, 1333, 372.0, 441.5, 879.75, 1332.84, 54.054054054054056, 1529.8247466216214, 40.5933277027027], "isController": false}, {"data": ["Choose flight-4", 100, 0, 0.0, 261.4600000000001, 240, 615, 255.0, 266.70000000000005, 277.84999999999997, 613.9099999999994, 56.46527385657821, 9.760110813099944, 50.01367518351214], "isController": false}, {"data": ["Home Page-0", 100, 0, 0.0, 1338.4199999999998, 944, 2457, 1277.5, 1837.2000000000016, 2424.9, 2456.85, 40.51863857374392, 188.23123480551052, 29.518461304700164], "isController": false}, {"data": ["Personal Information & Buy tickets", 100, 0, 0.0, 653.5200000000002, 588, 1208, 632.0, 712.6, 756.6499999999999, 1203.8799999999978, 47.080979284369114, 310.0723870056497, 254.40924405602635], "isController": false}, {"data": ["Personal Information & Buy tickets-3", 100, 0, 0.0, 255.82, 243, 271, 256.0, 263.9, 267.0, 270.99, 57.01254275940707, 9.79903078677309, 50.498414338654506], "isController": false}, {"data": ["Personal Information & Buy tickets-2", 100, 0, 0.0, 261.1699999999999, 244, 449, 258.0, 272.0, 274.0, 447.4999999999992, 57.30659025787966, 9.849570200573066, 50.646937679083095], "isController": false}, {"data": ["Personal Information & Buy tickets-5", 100, 0, 0.0, 254.94000000000003, 243, 294, 255.0, 263.0, 266.0, 293.81999999999994, 57.01254275940707, 9.743354475484606, 50.498414338654506], "isController": false}, {"data": ["Personal Information & Buy tickets-4", 100, 0, 0.0, 255.31, 244, 270, 255.0, 263.9, 265.95, 270.0, 57.33944954128441, 9.911213446100918, 50.78796946674312], "isController": false}, {"data": ["Home Page-5", 100, 0, 0.0, 339.65999999999985, 246, 1639, 270.5, 392.6000000000002, 602.6999999999999, 1636.0199999999986, 52.52100840336134, 208.59662224264707, 39.59591649159664], "isController": false}, {"data": ["Personal Information & Buy tickets-1", 100, 0, 0.0, 13.259999999999998, 8, 26, 12.0, 19.0, 20.0, 25.969999999999985, 66.22516556291392, 16.81498344370861, 57.36496274834437], "isController": false}, {"data": ["Personal Information & Buy tickets-0", 100, 0, 0.0, 385.5400000000001, 329, 758, 367.0, 446.0, 484.6499999999999, 755.7199999999989, 53.73455131649651, 303.3063541106932, 53.54249227565825], "isController": false}, {"data": ["Select source and destination-4", 100, 0, 0.0, 285.88000000000005, 244, 1181, 255.0, 269.8, 482.9999999999984, 1180.3199999999997, 57.14285714285714, 9.877232142857142, 50.613839285714285], "isController": false}, {"data": ["Select source and destination-3", 100, 0, 0.0, 261.71999999999997, 243, 626, 254.5, 269.9, 275.95, 624.6199999999993, 57.24098454493418, 9.838294218660561, 50.70075486548368], "isController": false}, {"data": ["Select source and destination-2", 100, 0, 0.0, 274.59, 244, 1040, 256.0, 270.9, 276.9, 1035.9399999999978, 57.37234652897304, 9.86087205966724, 50.70505235226621], "isController": false}, {"data": ["Select source and destination-1", 100, 0, 0.0, 25.26, 8, 395, 13.0, 23.700000000000017, 29.94999999999999, 394.07999999999953, 66.13756613756614, 16.792741402116402, 57.28908316798942], "isController": false}, {"data": ["Select source and destination-5", 100, 0, 0.0, 260.74999999999994, 244, 374, 255.5, 275.9, 312.95, 373.51999999999975, 57.110222729868646, 9.760047829811537, 50.58493360936608], "isController": false}, {"data": ["Select source and destination-0", 100, 0, 0.0, 532.6700000000002, 339, 1839, 520.0, 630.9, 662.9499999999998, 1828.809999999995, 53.87931034482758, 386.1083984375, 45.020794046336206], "isController": false}, {"data": ["Choose flight", 100, 0, 0.0, 731.03, 589, 1751, 652.0, 983.9000000000001, 1114.85, 1748.5399999999988, 46.68534080298786, 350.10358309990664, 246.93536268674137], "isController": false}]}, function(index, item){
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
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 3500, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
