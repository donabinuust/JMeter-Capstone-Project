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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.835727969348659, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.5, 500, 1500, "Logout and navigate back to Home Page"], "isController": false}, {"data": [0.0, 500, 1500, "Test"], "isController": true}, {"data": [0.9137931034482759, 500, 1500, "Logout and navigate back to Home Page-0"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-2"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-1"], "isController": false}, {"data": [0.9827586206896551, 500, 1500, "Logout and navigate back to Home Page-4"], "isController": false}, {"data": [0.017241379310344827, 500, 1500, "Home Page"], "isController": false}, {"data": [0.9827586206896551, 500, 1500, "Logout and navigate back to Home Page-3"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-3"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-2"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-5"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-1"], "isController": false}, {"data": [0.7931034482758621, 500, 1500, "Choose flight-0"], "isController": false}, {"data": [1.0, 500, 1500, "Home Page-3"], "isController": false}, {"data": [0.5, 500, 1500, "Home Page-4"], "isController": false}, {"data": [0.4827586206896552, 500, 1500, "Select source and destination"], "isController": false}, {"data": [1.0, 500, 1500, "Home Page-1"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-5"], "isController": false}, {"data": [1.0, 500, 1500, "Home Page-2"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-4"], "isController": false}, {"data": [0.5, 500, 1500, "Home Page-0"], "isController": false}, {"data": [0.5, 500, 1500, "Personal Information & Buy tickets"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-3"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-2"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-5"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-4"], "isController": false}, {"data": [1.0, 500, 1500, "Home Page-5"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-1"], "isController": false}, {"data": [0.8103448275862069, 500, 1500, "Personal Information & Buy tickets-0"], "isController": false}, {"data": [0.9827586206896551, 500, 1500, "Select source and destination-4"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-3"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-2"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-1"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-5"], "isController": false}, {"data": [0.6206896551724138, 500, 1500, "Select source and destination-0"], "isController": false}, {"data": [0.5, 500, 1500, "Choose flight"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 1015, 0, 0.0, 408.41773399014755, 8, 2519, 274.0, 831.0, 1064.3999999999996, 1923.8400000000001, 159.69162995594712, 2820.327864419446, 231.2338980884204], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Logout and navigate back to Home Page", 29, 0, 0.0, 746.2758620689656, 591, 1019, 711.0, 906.0, 982.0, 1019.0, 12.87172658677319, 71.91323027629826, 63.02620811140701], "isController": false}, {"data": ["Test", 29, 0, 0.0, 5055.448275862069, 4037, 6237, 5094.0, 5487.0, 5960.0, 6237.0, 4.642228269569394, 1434.769001620778, 117.63427695293741], "isController": true}, {"data": ["Logout and navigate back to Home Page-0", 29, 0, 0.0, 424.7931034482758, 319, 627, 409.0, 524.0, 595.0, 627.0, 15.064935064935066, 69.98427353896103, 10.975040584415584], "isController": false}, {"data": ["Logout and navigate back to Home Page-2", 29, 0, 0.0, 264.65517241379314, 247, 329, 261.0, 280.0, 314.5, 329.0, 15.658747300215982, 2.691347192224622, 13.089734071274297], "isController": false}, {"data": ["Logout and navigate back to Home Page-1", 29, 0, 0.0, 23.37931034482759, 8, 320, 13.0, 20.0, 170.5, 320.0, 18.04604853764779, 4.582004511512134, 14.768153002489111], "isController": false}, {"data": ["Logout and navigate back to Home Page-4", 29, 0, 0.0, 281.6206896551724, 245, 525, 262.0, 360.0, 469.5, 525.0, 15.658747300215982, 2.706638937634989, 13.120317562095032], "isController": false}, {"data": ["Home Page", 29, 0, 0.0, 1848.103448275862, 1495, 2519, 1832.0, 2121.0, 2323.5, 2519.0, 11.476058567471311, 3228.1009627275425, 51.73192026117926], "isController": false}, {"data": ["Logout and navigate back to Home Page-3", 29, 0, 0.0, 284.1379310344827, 242, 573, 260.0, 346.0, 462.5, 573.0, 15.692640692640692, 2.697172619047619, 13.148716517857142], "isController": false}, {"data": ["Choose flight-3", 29, 0, 0.0, 263.6896551724138, 246, 319, 260.0, 284.0, 305.5, 319.0, 25.17361111111111, 4.326714409722222, 22.297329372829864], "isController": false}, {"data": ["Choose flight-2", 29, 0, 0.0, 270.8620689655172, 246, 336, 263.0, 299.0, 334.5, 336.0, 23.789991796554553, 4.088904840032813, 21.025334546759638], "isController": false}, {"data": ["Logout and navigate back to Home Page-5", 29, 0, 0.0, 274.68965517241384, 245, 488, 256.0, 326.0, 412.0, 488.0, 15.127803860198226, 2.5853180425143454, 12.675445031298905], "isController": false}, {"data": ["Choose flight-1", 29, 0, 0.0, 12.379310344827585, 9, 22, 12.0, 19.0, 21.0, 22.0, 32.29398663697105, 8.199645044543429, 27.973404440423163], "isController": false}, {"data": ["Choose flight-0", 29, 0, 0.0, 476.06896551724134, 349, 730, 435.0, 646.0, 714.0, 730.0, 23.349436392914654, 153.11666540861515, 20.596662389291467], "isController": false}, {"data": ["Home Page-3", 29, 0, 0.0, 378.7241379310345, 293, 418, 386.0, 416.0, 417.0, 418.0, 32.22222222222222, 1242.5694444444443, 24.261067708333332], "isController": false}, {"data": ["Home Page-4", 29, 0, 0.0, 692.1379310344828, 567, 1475, 680.0, 774.0, 1145.0, 1475.0, 18.170426065162907, 2249.42421972901, 13.6633086622807], "isController": false}, {"data": ["Select source and destination", 29, 0, 0.0, 858.5862068965517, 618, 1503, 837.0, 1020.0, 1286.5, 1503.0, 19.28191489361702, 156.32077480884308, 101.0904515043218], "isController": false}, {"data": ["Home Page-1", 29, 0, 0.0, 61.103448275862064, 43, 142, 54.0, 99.0, 125.5, 142.0, 55.02846299810247, 4513.032569378558, 42.34612191650854], "isController": false}, {"data": ["Choose flight-5", 29, 0, 0.0, 262.344827586207, 251, 370, 257.0, 275.0, 324.5, 370.0, 25.349650349650346, 4.332215635926574, 22.453254753059444], "isController": false}, {"data": ["Home Page-2", 29, 0, 0.0, 333.37931034482756, 286, 470, 310.0, 400.0, 452.5, 470.0, 34.56495828367104, 978.2490781436234, 25.957473554827175], "isController": false}, {"data": ["Choose flight-4", 29, 0, 0.0, 262.655172413793, 247, 390, 258.0, 270.0, 336.5, 390.0, 25.327510917030565, 4.377899836244541, 22.433644923580786], "isController": false}, {"data": ["Home Page-0", 29, 0, 0.0, 1047.6551724137933, 870, 1354, 1035.0, 1278.0, 1326.5, 1354.0, 21.292217327459618, 98.91316194016152, 15.511713013950072], "isController": false}, {"data": ["Personal Information & Buy tickets", 29, 0, 0.0, 838.4482758620688, 626, 1359, 810.0, 1074.0, 1239.5, 1359.0, 13.321084060633899, 87.73182705558108, 71.98256990698208], "isController": false}, {"data": ["Personal Information & Buy tickets-3", 29, 0, 0.0, 280.51724137931035, 243, 464, 264.0, 364.0, 428.5, 464.0, 15.951595159515952, 2.741680418041804, 14.12900079070407], "isController": false}, {"data": ["Personal Information & Buy tickets-2", 29, 0, 0.0, 290.5862068965517, 248, 494, 267.0, 345.0, 451.0, 494.0, 16.048699501936913, 2.7583702268954067, 14.18366508716104], "isController": false}, {"data": ["Personal Information & Buy tickets-5", 29, 0, 0.0, 278.1724137931034, 247, 394, 258.0, 337.0, 384.5, 394.0, 15.995587424158852, 2.7336208976833976, 14.167966595421953], "isController": false}, {"data": ["Personal Information & Buy tickets-4", 29, 0, 0.0, 282.41379310344826, 246, 410, 260.0, 372.0, 407.0, 410.0, 15.969162995594713, 2.760294775605727, 14.144561364262113], "isController": false}, {"data": ["Home Page-5", 29, 0, 0.0, 338.7586206896552, 315, 377, 338.0, 357.0, 372.5, 377.0, 34.73053892215569, 137.9385759730539, 26.18357035928144], "isController": false}, {"data": ["Personal Information & Buy tickets-1", 29, 0, 0.0, 12.517241379310343, 9, 23, 12.0, 17.0, 22.0, 23.0, 18.483110261312937, 4.692977214786488, 16.01027226736775], "isController": false}, {"data": ["Personal Information & Buy tickets-0", 29, 0, 0.0, 501.3793103448277, 333, 1097, 465.0, 691.0, 902.5, 1097.0, 15.143603133159269, 85.4785411227154, 15.089547976501306], "isController": false}, {"data": ["Select source and destination-4", 29, 0, 0.0, 268.4137931034483, 244, 502, 260.0, 277.0, 394.0, 502.0, 28.942115768463076, 5.0026899326347305, 25.635252931636728], "isController": false}, {"data": ["Select source and destination-3", 29, 0, 0.0, 268.2068965517241, 248, 402, 261.0, 286.0, 344.0, 402.0, 25.217391304347828, 4.334239130434783, 22.336107336956523], "isController": false}, {"data": ["Select source and destination-2", 29, 0, 0.0, 263.551724137931, 242, 298, 260.0, 290.0, 297.5, 298.0, 28.74132804757185, 4.939915758176412, 25.401271370168487], "isController": false}, {"data": ["Select source and destination-1", 29, 0, 0.0, 13.137931034482756, 8, 21, 12.0, 21.0, 21.0, 21.0, 38.107752956636006, 9.67579664914586, 33.00935241458607], "isController": false}, {"data": ["Select source and destination-5", 29, 0, 0.0, 261.1379310344828, 246, 295, 259.0, 285.0, 292.5, 295.0, 28.942115768463076, 4.946162362774451, 25.635252931636728], "isController": false}, {"data": ["Select source and destination-0", 29, 0, 0.0, 566.1034482758621, 351, 1098, 558.0, 658.0, 939.5, 1098.0, 26.387625113739762, 189.086136544586, 22.047742265696087], "isController": false}, {"data": ["Choose flight", 29, 0, 0.0, 764.0344827586206, 618, 1038, 770.0, 960.0, 1034.0, 1038.0, 18.377693282636248, 137.81475265367553, 97.20571926489227], "isController": false}]}, function(index, item){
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
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 1015, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
