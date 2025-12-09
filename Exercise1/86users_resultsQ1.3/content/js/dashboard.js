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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.8401162790697675, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.47093023255813954, 500, 1500, "Logout and navigate back to Home Page"], "isController": false}, {"data": [0.0, 500, 1500, "Test"], "isController": true}, {"data": [0.9651162790697675, 500, 1500, "Logout and navigate back to Home Page-0"], "isController": false}, {"data": [0.9883720930232558, 500, 1500, "Logout and navigate back to Home Page-2"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-1"], "isController": false}, {"data": [0.9651162790697675, 500, 1500, "Logout and navigate back to Home Page-4"], "isController": false}, {"data": [0.0, 500, 1500, "Home Page"], "isController": false}, {"data": [0.9883720930232558, 500, 1500, "Logout and navigate back to Home Page-3"], "isController": false}, {"data": [0.9883720930232558, 500, 1500, "Choose flight-3"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-2"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-5"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-1"], "isController": false}, {"data": [0.8837209302325582, 500, 1500, "Choose flight-0"], "isController": false}, {"data": [0.9069767441860465, 500, 1500, "Home Page-3"], "isController": false}, {"data": [0.4883720930232558, 500, 1500, "Home Page-4"], "isController": false}, {"data": [0.4941860465116279, 500, 1500, "Select source and destination"], "isController": false}, {"data": [0.9825581395348837, 500, 1500, "Home Page-1"], "isController": false}, {"data": [0.9941860465116279, 500, 1500, "Choose flight-5"], "isController": false}, {"data": [0.9534883720930233, 500, 1500, "Home Page-2"], "isController": false}, {"data": [0.9941860465116279, 500, 1500, "Choose flight-4"], "isController": false}, {"data": [0.45348837209302323, 500, 1500, "Home Page-0"], "isController": false}, {"data": [0.4883720930232558, 500, 1500, "Personal Information & Buy tickets"], "isController": false}, {"data": [0.9767441860465116, 500, 1500, "Personal Information & Buy tickets-3"], "isController": false}, {"data": [0.9825581395348837, 500, 1500, "Personal Information & Buy tickets-2"], "isController": false}, {"data": [0.9941860465116279, 500, 1500, "Personal Information & Buy tickets-5"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-4"], "isController": false}, {"data": [0.9825581395348837, 500, 1500, "Home Page-5"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-1"], "isController": false}, {"data": [0.9883720930232558, 500, 1500, "Personal Information & Buy tickets-0"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-4"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-3"], "isController": false}, {"data": [0.9941860465116279, 500, 1500, "Select source and destination-2"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-1"], "isController": false}, {"data": [0.9825581395348837, 500, 1500, "Select source and destination-5"], "isController": false}, {"data": [0.8430232558139535, 500, 1500, "Select source and destination-0"], "isController": false}, {"data": [0.4941860465116279, 500, 1500, "Choose flight"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 3010, 0, 0.0, 429.49401993355445, 8, 4541, 260.0, 764.0, 1278.4499999999998, 2738.009999999999, 252.34741784037556, 4456.746992370891, 365.4009015027666], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Logout and navigate back to Home Page", 86, 0, 0.0, 764.6162790697674, 582, 4256, 625.5, 1019.1999999999996, 1694.9499999999998, 4256.0, 12.720011832569147, 71.06734626904304, 62.28333918798994], "isController": false}, {"data": ["Test", 86, 0, 0.0, 5596.697674418606, 4470, 11716, 5430.0, 6497.8, 7074.55, 11716.0, 7.281347896029126, 2250.447808187283, 184.51028503619509], "isController": true}, {"data": ["Logout and navigate back to Home Page-0", 86, 0, 0.0, 397.2325581395349, 323, 1854, 358.0, 446.19999999999993, 612.3499999999987, 1854.0, 19.729295710025234, 91.65259735604496, 14.373100194998853], "isController": false}, {"data": ["Logout and navigate back to Home Page-2", 86, 0, 0.0, 274.03488372093017, 244, 1343, 258.0, 269.0, 275.24999999999994, 1343.0, 20.17358667604973, 3.469167839549613, 16.86385761201032], "isController": false}, {"data": ["Logout and navigate back to Home Page-1", 86, 0, 0.0, 16.395348837209298, 8, 313, 12.0, 19.599999999999994, 23.949999999999974, 313.0, 21.34524695954331, 5.419691610821544, 17.468082961032515], "isController": false}, {"data": ["Logout and navigate back to Home Page-4", 86, 0, 0.0, 320.75581395348837, 243, 2401, 256.0, 266.3, 758.1499999999936, 2401.0, 13.420724094881399, 2.319793129681648, 11.245098899812733], "isController": false}, {"data": ["Home Page", 86, 0, 0.0, 2594.6976744186054, 1904, 4541, 2533.5, 3066.1, 3185.7999999999993, 4541.0, 18.810148731408574, 5291.114306512467, 84.79262357830271], "isController": false}, {"data": ["Logout and navigate back to Home Page-3", 86, 0, 0.0, 278.03488372093017, 243, 1314, 255.0, 267.0, 268.29999999999995, 1314.0, 20.131086142322097, 3.46003043071161, 16.8676483497191], "isController": false}, {"data": ["Choose flight-3", 86, 0, 0.0, 273.22093023255815, 244, 1255, 255.5, 269.3, 293.24999999999994, 1255.0, 35.37638831756479, 6.080316742081448, 31.33435957424928], "isController": false}, {"data": ["Choose flight-2", 86, 0, 0.0, 258.16279069767427, 243, 286, 258.0, 267.3, 268.65, 286.0, 35.80349708576187, 6.1553523105745205, 31.642739123646958], "isController": false}, {"data": ["Logout and navigate back to Home Page-5", 86, 0, 0.0, 253.54651162790697, 244, 268, 254.0, 262.0, 264.65, 268.0, 20.140515222482435, 3.4428973946135835, 16.875548887587822], "isController": false}, {"data": ["Choose flight-1", 86, 0, 0.0, 16.3953488372093, 8, 319, 12.0, 19.599999999999994, 21.64999999999999, 319.0, 39.63133640552995, 10.06264400921659, 34.329097062211986], "isController": false}, {"data": ["Choose flight-0", 86, 0, 0.0, 440.05813953488365, 328, 764, 407.5, 577.1999999999999, 672.25, 764.0, 34.51043338683788, 226.30621112560192, 30.443121112560192], "isController": false}, {"data": ["Home Page-3", 86, 0, 0.0, 471.0348837209301, 306, 1346, 393.0, 741.3, 1049.7499999999977, 1346.0, 34.62157809983897, 1335.0946054750402, 26.0676139794686], "isController": false}, {"data": ["Home Page-4", 86, 0, 0.0, 729.2093023255815, 526, 2223, 682.0, 869.0999999999999, 1248.7999999999986, 2223.0, 25.511717591219224, 3158.245999888757, 19.183615766834766], "isController": false}, {"data": ["Select source and destination", 86, 0, 0.0, 787.8139534883721, 602, 2771, 734.0, 920.8, 1117.3, 2771.0, 31.002162941600574, 251.35535891312185, 162.53851331560924], "isController": false}, {"data": ["Home Page-1", 86, 0, 0.0, 99.05813953488371, 39, 856, 60.0, 145.7, 406.59999999999945, 856.0, 64.41947565543072, 5283.21482911985, 49.572799625468164], "isController": false}, {"data": ["Choose flight-5", 86, 0, 0.0, 257.0813953488372, 243, 578, 253.0, 261.3, 264.0, 578.0, 35.714285714285715, 6.103515625, 31.63364955357143], "isController": false}, {"data": ["Home Page-2", 86, 0, 0.0, 412.9302325581396, 295, 1288, 374.0, 492.2999999999999, 859.749999999997, 1288.0, 52.89052890528905, 1496.8949396525215, 39.719547586100866], "isController": false}, {"data": ["Choose flight-4", 86, 0, 0.0, 258.1860465116279, 243, 557, 254.0, 264.0, 266.0, 557.0, 35.714285714285715, 6.173270089285714, 31.63364955357143], "isController": false}, {"data": ["Home Page-0", 86, 0, 0.0, 1303.9999999999995, 1097, 2311, 1267.5, 1497.4, 1590.2999999999997, 2311.0, 36.72075149444919, 170.59988124466267, 26.751641225448335], "isController": false}, {"data": ["Personal Information & Buy tickets", 86, 0, 0.0, 720.9651162790698, 576, 2596, 652.0, 904.8, 1103.8999999999992, 2596.0, 27.22380500158278, 179.29675134536248, 147.10790350981324], "isController": false}, {"data": ["Personal Information & Buy tickets-3", 86, 0, 0.0, 284.4883720930232, 246, 1560, 257.0, 272.5, 480.54999999999995, 1560.0, 31.013342949873785, 5.331826992426974, 27.469826226108907], "isController": false}, {"data": ["Personal Information & Buy tickets-2", 86, 0, 0.0, 273.95348837209286, 244, 781, 257.0, 271.3, 373.6999999999988, 781.0, 35.95317725752508, 6.179452341137124, 31.775024822324415], "isController": false}, {"data": ["Personal Information & Buy tickets-5", 86, 0, 0.0, 266.1627906976744, 242, 1030, 255.0, 262.3, 272.29999999999995, 1030.0, 35.96821413634463, 6.146911595566708, 31.858564669594312], "isController": false}, {"data": ["Personal Information & Buy tickets-4", 86, 0, 0.0, 258.58139534883713, 245, 481, 255.0, 266.0, 274.24999999999994, 481.0, 36.164844407064756, 6.25114986333053, 32.03272839571068], "isController": false}, {"data": ["Home Page-5", 86, 0, 0.0, 314.3255813953489, 248, 1146, 263.0, 359.9, 449.09999999999957, 1146.0, 53.5491905354919, 212.68023233188043, 40.37106942714819], "isController": false}, {"data": ["Personal Information & Buy tickets-1", 86, 0, 0.0, 19.523255813953494, 9, 314, 12.0, 20.299999999999997, 26.949999999999974, 314.0, 40.14939309056957, 10.194181839402429, 34.777843429038285], "isController": false}, {"data": ["Personal Information & Buy tickets-0", 86, 0, 0.0, 398.59302325581405, 321, 1253, 374.0, 437.3, 450.95, 1253.0, 34.1948310139165, 193.0153454274354, 34.072518016898606], "isController": false}, {"data": ["Select source and destination-4", 86, 0, 0.0, 257.3023255813953, 244, 497, 254.0, 264.6, 272.59999999999997, 497.0, 54.43037974683544, 9.410848496835442, 48.21128362341772], "isController": false}, {"data": ["Select source and destination-3", 86, 0, 0.0, 257.9883720930233, 245, 374, 257.0, 265.3, 268.65, 374.0, 54.39595192915876, 9.349304237824162, 48.180789452877924], "isController": false}, {"data": ["Select source and destination-2", 86, 0, 0.0, 259.2674418604651, 243, 568, 255.0, 264.3, 269.65, 568.0, 54.39595192915876, 9.349304237824162, 48.07454735926629], "isController": false}, {"data": ["Select source and destination-1", 86, 0, 0.0, 13.104651162790697, 8, 30, 12.0, 17.299999999999997, 21.64999999999999, 30.0, 64.22703510082151, 16.307645631067963, 55.634160287528005], "isController": false}, {"data": ["Select source and destination-5", 86, 0, 0.0, 296.406976744186, 245, 2394, 257.5, 316.79999999999995, 334.59999999999997, 2394.0, 35.81840899625156, 6.121310131195336, 31.72587593710954], "isController": false}, {"data": ["Select source and destination-0", 86, 0, 0.0, 476.55813953488376, 335, 1112, 461.0, 582.0999999999999, 673.1499999999997, 1112.0, 51.160023795359905, 366.62398683819157, 42.74857320791195], "isController": false}, {"data": ["Choose flight", 86, 0, 0.0, 728.6046511627904, 587, 1626, 678.5, 934.6999999999999, 1016.0999999999999, 1626.0, 31.09182935647144, 233.1597692968185, 164.4561613114606], "isController": false}]}, function(index, item){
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
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 3010, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
