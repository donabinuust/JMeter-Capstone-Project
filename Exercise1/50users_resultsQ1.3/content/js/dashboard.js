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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.8513888888888889, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.5, 500, 1500, "Logout and navigate back to Home Page"], "isController": false}, {"data": [0.0, 500, 1500, "Test"], "isController": true}, {"data": [0.99, 500, 1500, "Logout and navigate back to Home Page-0"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-2"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-1"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-4"], "isController": false}, {"data": [0.0, 500, 1500, "Home Page"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-3"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-3"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-2"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-5"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-1"], "isController": false}, {"data": [0.97, 500, 1500, "Choose flight-0"], "isController": false}, {"data": [0.97, 500, 1500, "Home Page-3"], "isController": false}, {"data": [0.49, 500, 1500, "Home Page-4"], "isController": false}, {"data": [0.49, 500, 1500, "Select source and destination"], "isController": false}, {"data": [1.0, 500, 1500, "Home Page-1"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-5"], "isController": false}, {"data": [1.0, 500, 1500, "Home Page-2"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-4"], "isController": false}, {"data": [0.5, 500, 1500, "Home Page-0"], "isController": false}, {"data": [0.5, 500, 1500, "Personal Information & Buy tickets"], "isController": false}, {"data": [0.98, 500, 1500, "Personal Information & Buy tickets-3"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-2"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-5"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-4"], "isController": false}, {"data": [0.95, 500, 1500, "Home Page-5"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-1"], "isController": false}, {"data": [0.95, 500, 1500, "Personal Information & Buy tickets-0"], "isController": false}, {"data": [0.94, 500, 1500, "Select source and destination-4"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-3"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-2"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-1"], "isController": false}, {"data": [0.96, 500, 1500, "Select source and destination-5"], "isController": false}, {"data": [0.96, 500, 1500, "Select source and destination-0"], "isController": false}, {"data": [0.5, 500, 1500, "Choose flight"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 1750, 0, 0.0, 391.3268571428564, 8, 3383, 262.5, 704.9000000000001, 972.8999999999996, 2292.82, 212.4817872753764, 3752.679736826129, 307.67481369900435], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Logout and navigate back to Home Page", 50, 0, 0.0, 657.5799999999999, 593, 1020, 627.5, 771.0999999999999, 882.7499999999997, 1020.0, 13.642564802182811, 76.22196879263302, 66.8006053888131], "isController": false}, {"data": ["Test", 50, 0, 0.0, 4925.62, 4303, 8222, 4924.5, 5299.2, 5397.099999999999, 8222.0, 6.074596039363382, 1877.4796690863807, 153.9308568597376], "isController": true}, {"data": ["Logout and navigate back to Home Page-0", 50, 0, 0.0, 378.12000000000006, 332, 758, 361.5, 428.09999999999997, 472.19999999999993, 758.0, 14.688601645123384, 68.23830879112809, 10.700875807873091], "isController": false}, {"data": ["Logout and navigate back to Home Page-2", 50, 0, 0.0, 261.5999999999999, 246, 479, 257.0, 266.7, 276.25, 479.0, 15.124016938898972, 2.5994404113732608, 12.64273290986086], "isController": false}, {"data": ["Logout and navigate back to Home Page-1", 50, 0, 0.0, 12.340000000000002, 8, 18, 12.0, 16.9, 17.0, 18.0, 16.291951775822746, 4.136628380579993, 13.332671472792441], "isController": false}, {"data": ["Logout and navigate back to Home Page-4", 50, 0, 0.0, 261.23999999999995, 242, 470, 255.5, 262.0, 328.69999999999936, 470.0, 15.078407720144753, 2.6063263344390832, 12.634056468636913], "isController": false}, {"data": ["Home Page", 50, 0, 0.0, 2070.3199999999997, 1711, 2722, 2007.0, 2397.6, 2558.899999999999, 2722.0, 18.34862385321101, 5161.299455275229, 82.71215596330275], "isController": false}, {"data": ["Logout and navigate back to Home Page-3", 50, 0, 0.0, 261.38, 246, 490, 257.5, 265.9, 271.15, 490.0, 15.096618357487921, 2.594731280193237, 12.64931499094203], "isController": false}, {"data": ["Choose flight-3", 50, 0, 0.0, 258.41999999999996, 243, 344, 256.0, 268.9, 291.24999999999983, 344.0, 16.366612111292962, 2.8130114566284776, 14.49659881342062], "isController": false}, {"data": ["Choose flight-2", 50, 0, 0.0, 262.68, 245, 489, 258.0, 269.8, 274.25, 489.0, 16.355904481517825, 2.8124488877984954, 14.45516948806019], "isController": false}, {"data": ["Logout and navigate back to Home Page-5", 50, 0, 0.0, 251.93999999999994, 243, 265, 252.0, 258.9, 261.45, 265.0, 15.128593040847202, 2.5854529122541603, 12.676106278366111], "isController": false}, {"data": ["Choose flight-1", 50, 0, 0.0, 12.06, 8, 17, 12.0, 16.0, 16.449999999999996, 17.0, 17.780938833570413, 4.514691500711238, 15.402043696657184], "isController": false}, {"data": ["Choose flight-0", 50, 0, 0.0, 378.58000000000004, 329, 694, 363.0, 398.8, 568.8, 694.0, 15.817779183802596, 103.72817640778234, 13.9533202507118], "isController": false}, {"data": ["Home Page-3", 50, 0, 0.0, 388.6199999999999, 305, 702, 383.0, 414.9, 637.5, 702.0, 39.0625, 1506.34765625, 29.41131591796875], "isController": false}, {"data": ["Home Page-4", 50, 0, 0.0, 691.0400000000003, 533, 1638, 665.0, 833.0999999999999, 929.0999999999997, 1638.0, 27.99552071668533, 3465.7328264977605, 21.051319288913774], "isController": false}, {"data": ["Select source and destination", 50, 0, 0.0, 860.0799999999998, 630, 3383, 774.5, 1069.2, 1245.549999999999, 3383.0, 14.509576320371444, 117.63922391903655, 76.0707047119849], "isController": false}, {"data": ["Home Page-1", 50, 0, 0.0, 57.64000000000001, 38, 116, 54.5, 75.39999999999999, 87.74999999999994, 116.0, 51.86721991701245, 4253.770503760374, 39.913446576763484], "isController": false}, {"data": ["Choose flight-5", 50, 0, 0.0, 270.9199999999999, 241, 500, 255.0, 328.09999999999997, 337.7, 500.0, 16.38806948541462, 2.800695468698787, 14.515604514913143], "isController": false}, {"data": ["Home Page-2", 50, 0, 0.0, 348.90000000000003, 290, 411, 361.0, 388.9, 403.45, 411.0, 40.48582995951417, 1145.8201543522266, 30.403909412955464], "isController": false}, {"data": ["Choose flight-4", 50, 0, 0.0, 264.79999999999995, 245, 334, 255.0, 322.9, 329.34999999999997, 334.0, 16.382699868938403, 2.831775270314548, 14.510848419069463], "isController": false}, {"data": ["Home Page-0", 50, 0, 0.0, 970.1, 858, 1474, 960.0, 1049.8, 1068.9, 1474.0, 33.51206434316354, 155.70411988941018, 24.4140625], "isController": false}, {"data": ["Personal Information & Buy tickets", 50, 0, 0.0, 671.28, 587, 1152, 631.5, 857.4, 907.05, 1152.0, 13.48435814455232, 88.80713996763754, 72.86478349177453], "isController": false}, {"data": ["Personal Information & Buy tickets-3", 50, 0, 0.0, 271.65999999999997, 244, 797, 254.0, 267.0, 401.9499999999988, 797.0, 15.051173991571343, 2.5869205298013243, 13.331459775737507], "isController": false}, {"data": ["Personal Information & Buy tickets-2", 50, 0, 0.0, 259.4400000000001, 244, 272, 260.5, 266.0, 269.0, 272.0, 16.550810989738498, 2.844670638861304, 14.627425728235684], "isController": false}, {"data": ["Personal Information & Buy tickets-5", 50, 0, 0.0, 252.3, 242, 261, 252.5, 258.0, 260.45, 261.0, 16.561775422325272, 2.830381541901292, 14.669463191454124], "isController": false}, {"data": ["Personal Information & Buy tickets-4", 50, 0, 0.0, 254.84, 245, 270, 255.0, 262.9, 267.45, 270.0, 16.518004625041296, 2.8551629088206143, 14.630693549719194], "isController": false}, {"data": ["Home Page-5", 50, 0, 0.0, 350.2399999999999, 253, 670, 334.5, 536.8999999999997, 640.0, 670.0, 40.783034257748774, 161.97714875611746, 30.746584420880914], "isController": false}, {"data": ["Personal Information & Buy tickets-1", 50, 0, 0.0, 12.059999999999997, 8, 32, 11.0, 16.0, 19.449999999999996, 32.0, 18.037518037518037, 4.579838564213564, 15.62429540945166], "isController": false}, {"data": ["Personal Information & Buy tickets-0", 50, 0, 0.0, 388.26, 327, 636, 359.5, 501.69999999999993, 599.8, 636.0, 15.903307888040713, 89.7667183524173, 15.846465986800254], "isController": false}, {"data": ["Select source and destination-4", 50, 0, 0.0, 326.8, 248, 1002, 265.0, 509.5, 584.0999999999996, 1002.0, 16.55629139072848, 2.861780836092715, 14.664605753311259], "isController": false}, {"data": ["Select source and destination-3", 50, 0, 0.0, 272.5400000000001, 245, 357, 260.0, 321.5, 337.29999999999995, 357.0, 16.611295681063122, 2.8550664451827243, 14.713325373754154], "isController": false}, {"data": ["Select source and destination-2", 50, 0, 0.0, 262.56, 244, 326, 254.0, 317.8, 323.34999999999997, 326.0, 16.644474034620508, 2.8646700233022635, 14.71020410286285], "isController": false}, {"data": ["Select source and destination-1", 50, 0, 0.0, 14.379999999999997, 8, 28, 13.5, 20.0, 22.89999999999999, 28.0, 17.99208348326736, 4.5683024469233535, 15.584939501619289], "isController": false}, {"data": ["Select source and destination-5", 50, 0, 0.0, 312.04, 247, 620, 264.0, 485.3999999999999, 574.2499999999998, 620.0, 16.21271076523995, 2.7707269374189365, 14.36028189850843], "isController": false}, {"data": ["Select source and destination-0", 50, 0, 0.0, 463.3199999999999, 344, 3055, 397.0, 480.9, 553.9499999999997, 3055.0, 16.03592046183451, 114.91428299390635, 13.399076431205902], "isController": false}, {"data": ["Choose flight", 50, 0, 0.0, 666.3600000000002, 599, 1061, 631.0, 721.2, 958.7499999999994, 1061.0, 14.619883040935672, 109.63712993421053, 77.32975831505848], "isController": false}]}, function(index, item){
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
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 1750, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
