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

    var data = {"OkPercent": 99.0, "KoPercent": 1.0};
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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.7680555555555556, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.45, 500, 1500, "Logout and navigate back to Home Page"], "isController": false}, {"data": [0.0, 500, 1500, "Test"], "isController": true}, {"data": [0.9, 500, 1500, "Logout and navigate back to Home Page-0"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-2"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-1"], "isController": false}, {"data": [0.975, 500, 1500, "Logout and navigate back to Home Page-4"], "isController": false}, {"data": [0.0, 500, 1500, "Home Page"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-3"], "isController": false}, {"data": [0.975, 500, 1500, "Choose flight-3"], "isController": false}, {"data": [0.975, 500, 1500, "Choose flight-2"], "isController": false}, {"data": [0.975, 500, 1500, "Logout and navigate back to Home Page-5"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-1"], "isController": false}, {"data": [0.95, 500, 1500, "Choose flight-0"], "isController": false}, {"data": [0.575, 500, 1500, "Home Page-3"], "isController": false}, {"data": [0.275, 500, 1500, "Home Page-4"], "isController": false}, {"data": [0.45, 500, 1500, "Select source and destination"], "isController": false}, {"data": [0.5, 500, 1500, "Home Page-1"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-5"], "isController": false}, {"data": [0.8, 500, 1500, "Home Page-2"], "isController": false}, {"data": [0.975, 500, 1500, "Choose flight-4"], "isController": false}, {"data": [0.0, 500, 1500, "Home Page-0"], "isController": false}, {"data": [0.475, 500, 1500, "Personal Information & Buy tickets"], "isController": false}, {"data": [0.975, 500, 1500, "Personal Information & Buy tickets-3"], "isController": false}, {"data": [0.925, 500, 1500, "Personal Information & Buy tickets-2"], "isController": false}, {"data": [0.975, 500, 1500, "Personal Information & Buy tickets-5"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-4"], "isController": false}, {"data": [0.45, 500, 1500, "Home Page-5"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-1"], "isController": false}, {"data": [0.85, 500, 1500, "Personal Information & Buy tickets-0"], "isController": false}, {"data": [0.95, 500, 1500, "Select source and destination-4"], "isController": false}, {"data": [0.9, 500, 1500, "Select source and destination-3"], "isController": false}, {"data": [0.95, 500, 1500, "Select source and destination-2"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-1"], "isController": false}, {"data": [0.925, 500, 1500, "Select source and destination-5"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-0"], "isController": false}, {"data": [0.5, 500, 1500, "Choose flight"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 700, 7, 1.0, 1807.8071428571427, 8, 19889, 264.0, 4509.699999999986, 15404.5, 19852.85, 27.584032785593255, 488.0647492069591, 39.59278455885251], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Logout and navigate back to Home Page", 20, 0, 0.0, 1083.45, 582, 8528, 618.5, 1697.400000000002, 8190.949999999995, 8528.0, 1.0829542993285683, 6.052064720056314, 5.3026688055014075], "isController": false}, {"data": ["Test", 20, 2, 10.0, 17148.45, 7066, 25063, 22225.5, 24267.2, 25027.899999999998, 25063.0, 0.79767080126032, 246.99116860018745, 20.036415541618474], "isController": true}, {"data": ["Logout and navigate back to Home Page-0", 20, 0, 0.0, 803.45, 324, 8256, 350.5, 1400.2000000000023, 7918.899999999995, 8256.0, 1.098780353807274, 5.104607323371058, 0.8004786561916272], "isController": false}, {"data": ["Logout and navigate back to Home Page-2", 20, 0, 0.0, 260.35, 247, 280, 260.0, 270.8, 279.55, 280.0, 1.1032048099729714, 0.18961332671410447, 0.9222102708367808], "isController": false}, {"data": ["Logout and navigate back to Home Page-1", 20, 0, 0.0, 13.299999999999999, 10, 24, 12.0, 21.800000000000004, 23.9, 24.0, 1.1181930001118194, 0.28500817678631335, 0.9150837247008834], "isController": false}, {"data": ["Logout and navigate back to Home Page-4", 20, 0, 0.0, 266.95, 245, 504, 252.5, 270.40000000000003, 492.3499999999998, 504.0, 1.1037527593818985, 0.19100096578366446, 0.9248240894039734], "isController": false}, {"data": ["Home Page", 20, 0, 0.0, 12773.4, 4613, 19889, 15536.0, 19883.0, 19888.75, 19889.0, 1.0053282396702523, 282.7909796923696, 4.53183120538856], "isController": false}, {"data": ["Logout and navigate back to Home Page-3", 20, 0, 0.0, 256.90000000000003, 243, 271, 256.5, 268.6, 270.9, 271.0, 1.102596615028392, 0.18950879320800487, 0.9238553668890237], "isController": false}, {"data": ["Choose flight-3", 20, 0, 0.0, 270.75, 244, 512, 256.5, 276.9, 500.24999999999983, 512.0, 1.103996467211305, 0.18974939280194303, 0.9778562458600133], "isController": false}, {"data": ["Choose flight-2", 20, 0, 0.0, 271.85, 248, 501, 260.5, 277.5, 489.84999999999985, 501.0, 1.1047892614483787, 0.18988565431144008, 0.97640066563553], "isController": false}, {"data": ["Logout and navigate back to Home Page-5", 20, 0, 0.0, 265.0, 243, 531, 253.0, 262.40000000000003, 517.5999999999998, 531.0, 1.1038136762514486, 0.18885562117114632, 0.9248751310778741], "isController": false}, {"data": ["Choose flight-1", 20, 0, 0.0, 13.5, 10, 22, 12.0, 20.0, 21.9, 22.0, 1.119444755401321, 0.28532722769506325, 0.9696752910556364], "isController": false}, {"data": ["Choose flight-0", 20, 0, 0.0, 413.79999999999995, 329, 1062, 359.5, 575.1000000000004, 1038.5999999999997, 1062.0, 1.098780353807274, 7.20538093341391, 0.9692122603285352], "isController": false}, {"data": ["Home Page-3", 20, 0, 0.0, 5633.8, 291, 15458, 435.0, 15427.2, 15456.5, 15458.0, 1.2833675564681724, 49.4898613963039, 0.9662855332392197], "isController": false}, {"data": ["Home Page-4", 20, 0, 0.0, 7426.45, 562, 15749, 695.5, 15736.3, 15748.4, 15749.0, 1.2596838193613402, 155.94393619701455, 0.9472231844806953], "isController": false}, {"data": ["Select source and destination", 20, 2, 10.0, 1650.05, 584, 18398, 620.0, 3018.300000000005, 17640.899999999987, 18398.0, 1.0865431629271471, 9.422843975797251, 5.455953407670995], "isController": false}, {"data": ["Home Page-1", 20, 0, 0.0, 7576.499999999999, 38, 15095, 7595.0, 15093.4, 15094.95, 15095.0, 1.313111417503775, 107.69308893047075, 1.010480270500952], "isController": false}, {"data": ["Choose flight-5", 20, 0, 0.0, 254.40000000000003, 243, 269, 254.5, 266.5, 268.9, 269.0, 1.105094485578517, 0.18885892087523484, 0.9788288070505029], "isController": false}, {"data": ["Home Page-2", 20, 0, 0.0, 3338.7, 281, 15447, 310.0, 15431.8, 15446.25, 15447.0, 1.282791353986274, 36.30525022448849, 0.9633462414213328], "isController": false}, {"data": ["Choose flight-4", 20, 0, 0.0, 268.5, 246, 520, 255.0, 268.7, 507.4499999999998, 520.0, 1.1041183614883514, 0.1908485839682014, 0.9779642127636082], "isController": false}, {"data": ["Home Page-0", 20, 0, 0.0, 4091.000000000001, 3923, 6860, 3947.5, 3966.3, 6715.3499999999985, 6860.0, 2.915026963999417, 13.54462724092698, 2.1236426905698877], "isController": false}, {"data": ["Personal Information & Buy tickets", 20, 0, 0.0, 933.8000000000001, 589, 4570, 655.0, 1403.3000000000009, 4413.599999999998, 4570.0, 1.08038029386344, 7.11700518582541, 5.838010057665298], "isController": false}, {"data": ["Personal Information & Buy tickets-3", 20, 0, 0.0, 294.35, 243, 817, 256.0, 451.1000000000004, 799.6999999999998, 817.0, 1.1047892614483787, 0.19010143346406672, 0.9785584571617963], "isController": false}, {"data": ["Personal Information & Buy tickets-2", 20, 0, 0.0, 441.34999999999985, 242, 3668, 258.0, 490.4000000000005, 3510.299999999998, 3668.0, 1.1038745998454575, 0.18994404735622034, 0.9755922977149797], "isController": false}, {"data": ["Personal Information & Buy tickets-5", 20, 0, 0.0, 265.95, 246, 531, 252.0, 261.7, 517.5499999999998, 531.0, 1.1046062078868883, 0.18899121838064728, 0.9783963188998122], "isController": false}, {"data": ["Personal Information & Buy tickets-4", 20, 0, 0.0, 255.90000000000006, 243, 272, 255.0, 262.5, 271.55, 272.0, 1.1043012533819228, 0.1908801971177737, 0.9781262078294959], "isController": false}, {"data": ["Home Page-5", 20, 0, 0.0, 7889.05, 309, 15645, 7969.5, 15407.2, 15633.2, 15645.0, 1.2675074466062488, 5.034133579441029, 0.9555817859179923], "isController": false}, {"data": ["Personal Information & Buy tickets-1", 20, 0, 0.0, 12.450000000000001, 9, 26, 11.0, 19.60000000000001, 25.699999999999996, 26.0, 1.1195700850873265, 0.28535917207792205, 0.9697838530004478], "isController": false}, {"data": ["Personal Information & Buy tickets-0", 20, 0, 0.0, 443.40000000000003, 329, 900, 373.0, 620.5, 886.0999999999998, 900.0, 1.0960705869457992, 6.186804680221407, 1.0921636947169397], "isController": false}, {"data": ["Select source and destination-4", 20, 1, 5.0, 1155.65, 244, 18032, 255.0, 475.8000000000005, 17155.349999999988, 18032.0, 1.1075423634954036, 0.3164715776940968, 0.9319471460017721], "isController": false}, {"data": ["Select source and destination-3", 20, 2, 10.0, 1276.45, 247, 18033, 256.5, 2625.8000000000056, 17275.74999999999, 18033.0, 1.1074810343872863, 0.4402886026358048, 0.8828484066116618], "isController": false}, {"data": ["Select source and destination-2", 20, 1, 5.0, 1144.3, 245, 18035, 254.5, 270.5, 17146.79999999999, 18035.0, 1.1073583965450418, 0.31539167612535296, 0.9297376771773435], "isController": false}, {"data": ["Select source and destination-1", 20, 0, 0.0, 13.250000000000002, 8, 29, 12.5, 18.700000000000006, 28.499999999999993, 29.0, 1.3428226131328052, 0.3422624043238888, 1.163167634617967], "isController": false}, {"data": ["Select source and destination-5", 20, 1, 5.0, 1159.75, 247, 18031, 258.0, 489.0000000000005, 17155.099999999988, 18031.0, 1.1076650420912715, 0.3144513942733717, 0.9320503745292423], "isController": false}, {"data": ["Select source and destination-0", 20, 0, 0.0, 347.74999999999994, 322, 364, 349.0, 362.0, 363.9, 364.0, 1.3132838663077024, 9.410243203755993, 1.097246105292534], "isController": false}, {"data": ["Choose flight", 20, 0, 0.0, 707.7499999999999, 593, 1343, 646.0, 1078.2000000000005, 1330.85, 1343.0, 1.083012942004657, 8.122597065034928, 5.72838754602805], "isController": false}]}, function(index, item){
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
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 5, 71.42857142857143, 0.7142857142857143], "isController": false}, {"data": ["Assertion failed", 2, 28.571428571428573, 0.2857142857142857], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 700, 7, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 5, "Assertion failed", 2, "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["Select source and destination", 20, 2, "Assertion failed", 2, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["Select source and destination-4", 20, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Select source and destination-3", 20, 2, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 2, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Select source and destination-2", 20, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["Select source and destination-5", 20, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
