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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.8476190476190476, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.5, 500, 1500, "Logout and navigate back to Home Page"], "isController": false}, {"data": [0.0, 500, 1500, "Test"], "isController": true}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-0"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-2"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-1"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-4"], "isController": false}, {"data": [0.0, 500, 1500, "Home Page"], "isController": false}, {"data": [0.9857142857142858, 500, 1500, "Logout and navigate back to Home Page-3"], "isController": false}, {"data": [0.9857142857142858, 500, 1500, "Choose flight-3"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-2"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-5"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-1"], "isController": false}, {"data": [0.9714285714285714, 500, 1500, "Choose flight-0"], "isController": false}, {"data": [1.0, 500, 1500, "Home Page-3"], "isController": false}, {"data": [0.5, 500, 1500, "Home Page-4"], "isController": false}, {"data": [0.5, 500, 1500, "Select source and destination"], "isController": false}, {"data": [1.0, 500, 1500, "Home Page-1"], "isController": false}, {"data": [0.9714285714285714, 500, 1500, "Choose flight-5"], "isController": false}, {"data": [1.0, 500, 1500, "Home Page-2"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-4"], "isController": false}, {"data": [0.5, 500, 1500, "Home Page-0"], "isController": false}, {"data": [0.4857142857142857, 500, 1500, "Personal Information & Buy tickets"], "isController": false}, {"data": [0.9857142857142858, 500, 1500, "Personal Information & Buy tickets-3"], "isController": false}, {"data": [0.9857142857142858, 500, 1500, "Personal Information & Buy tickets-2"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-5"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-4"], "isController": false}, {"data": [1.0, 500, 1500, "Home Page-5"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-1"], "isController": false}, {"data": [0.9857142857142858, 500, 1500, "Personal Information & Buy tickets-0"], "isController": false}, {"data": [0.9142857142857143, 500, 1500, "Select source and destination-4"], "isController": false}, {"data": [0.9857142857142858, 500, 1500, "Select source and destination-3"], "isController": false}, {"data": [0.9857142857142858, 500, 1500, "Select source and destination-2"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-1"], "isController": false}, {"data": [0.8714285714285714, 500, 1500, "Select source and destination-5"], "isController": false}, {"data": [0.9142857142857143, 500, 1500, "Select source and destination-0"], "isController": false}, {"data": [0.4857142857142857, 500, 1500, "Choose flight"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 1225, 0, 0.0, 398.5730612244892, 8, 4454, 267.0, 699.8000000000002, 1067.7, 2156.5, 125.65391322186892, 2219.196760565186, 181.94734716381166], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Logout and navigate back to Home Page", 35, 0, 0.0, 635.7142857142856, 589, 1175, 618.0, 660.4, 766.9999999999978, 1175.0, 6.5359477124183005, 36.52088439542484, 32.0031658496732], "isController": false}, {"data": ["Test", 35, 0, 0.0, 4956.800000000002, 4387, 9005, 4807.0, 5225.0, 6485.7999999999865, 9005.0, 3.8725381721619825, 1196.8880957485062, 98.13037660433724], "isController": true}, {"data": ["Logout and navigate back to Home Page-0", 35, 0, 0.0, 352.8571428571427, 326, 399, 349.0, 384.8, 390.99999999999994, 399.0, 6.874877234335101, 31.937295902082106, 5.0084554851699075], "isController": false}, {"data": ["Logout and navigate back to Home Page-2", 35, 0, 0.0, 256.2, 248, 269, 255.0, 265.4, 268.2, 269.0, 6.9888178913738015, 1.2027630790734825, 5.842214956070287], "isController": false}, {"data": ["Logout and navigate back to Home Page-1", 35, 0, 0.0, 13.342857142857143, 8, 26, 12.0, 21.0, 21.99999999999998, 26.0, 7.349853002939942, 1.8661736140277196, 6.014821109827804], "isController": false}, {"data": ["Logout and navigate back to Home Page-4", 35, 0, 0.0, 256.0857142857143, 244, 307, 255.0, 265.8, 278.1999999999998, 307.0, 6.993006993006993, 1.2110935939060938, 5.859375], "isController": false}, {"data": ["Home Page", 35, 0, 0.0, 2012.142857142857, 1708, 2328, 1995.0, 2241.6, 2312.0, 2328.0, 15.002143163309045, 4219.953436428418, 67.62684847835405], "isController": false}, {"data": ["Logout and navigate back to Home Page-3", 35, 0, 0.0, 275.4857142857143, 247, 824, 258.0, 276.4, 388.7999999999977, 824.0, 6.983240223463687, 1.201023792897047, 5.851191515363129], "isController": false}, {"data": ["Choose flight-3", 35, 0, 0.0, 271.42857142857144, 247, 563, 257.0, 320.99999999999994, 392.5999999999991, 563.0, 33.0812854442344, 5.685845935727788, 29.301490134688088], "isController": false}, {"data": ["Choose flight-2", 35, 0, 0.0, 257.71428571428567, 247, 324, 255.0, 268.6, 283.19999999999976, 324.0, 44.699872286079184, 7.68279054916986, 39.50525822158365], "isController": false}, {"data": ["Logout and navigate back to Home Page-5", 35, 0, 0.0, 253.11428571428567, 243, 278, 252.0, 259.8, 265.99999999999994, 278.0, 6.993006993006993, 1.1958744380619382, 5.859375], "isController": false}, {"data": ["Choose flight-1", 35, 0, 0.0, 13.200000000000001, 9, 26, 11.0, 21.0, 21.99999999999998, 26.0, 66.53992395437263, 16.894902566539923, 57.63760990969581], "isController": false}, {"data": ["Choose flight-0", 35, 0, 0.0, 377.57142857142867, 332, 823, 356.0, 420.1999999999999, 645.3999999999991, 823.0, 40.46242774566474, 265.337111632948, 35.69251264450867], "isController": false}, {"data": ["Home Page-3", 35, 0, 0.0, 379.1428571428571, 307, 433, 389.0, 422.0, 429.79999999999995, 433.0, 38.33515881708652, 1478.2995618838993, 28.86367914841183], "isController": false}, {"data": ["Home Page-4", 35, 0, 0.0, 655.7142857142856, 549, 721, 665.0, 714.4, 718.6, 721.0, 28.225806451612904, 3494.2390688004034, 21.224483366935484], "isController": false}, {"data": ["Select source and destination", 35, 0, 0.0, 830.0571428571428, 606, 1110, 808.0, 1059.2, 1084.3999999999999, 1110.0, 30.946065428824053, 250.8867636494253, 162.24320982537577], "isController": false}, {"data": ["Home Page-1", 35, 0, 0.0, 63.342857142857135, 42, 129, 55.0, 97.4, 108.19999999999989, 129.0, 60.24096385542169, 4940.523814006025, 46.357304216867476], "isController": false}, {"data": ["Choose flight-5", 35, 0, 0.0, 381.79999999999995, 244, 4091, 258.0, 328.4, 1103.799999999984, 4091.0, 8.511673151750973, 1.4546316421449417, 7.539147996716926], "isController": false}, {"data": ["Home Page-2", 35, 0, 0.0, 327.5714285714286, 286, 416, 307.0, 400.2, 413.59999999999997, 416.0, 39.45885005636979, 1116.7548178551297, 29.63267157553551], "isController": false}, {"data": ["Choose flight-4", 35, 0, 0.0, 276.57142857142867, 246, 488, 256.0, 331.2, 391.1999999999995, 488.0, 40.36908881199538, 6.982365556516724, 35.75660503171857], "isController": false}, {"data": ["Home Page-0", 35, 0, 0.0, 1073.8571428571431, 993, 1220, 1057.0, 1174.4, 1201.6, 1220.0, 28.57142857142857, 132.72879464285714, 20.814732142857142], "isController": false}, {"data": ["Personal Information & Buy tickets", 35, 0, 0.0, 692.3142857142857, 606, 1531, 630.0, 896.1999999999999, 1374.1999999999991, 1531.0, 6.50074294205052, 42.81783989598811, 35.127772973161214], "isController": false}, {"data": ["Personal Information & Buy tickets-3", 35, 0, 0.0, 280.0571428571428, 246, 960, 260.0, 270.0, 415.1999999999971, 960.0, 7.178014766201805, 1.2345224056603772, 6.357870500922887], "isController": false}, {"data": ["Personal Information & Buy tickets-2", 35, 0, 0.0, 274.71428571428567, 246, 565, 261.0, 274.0, 502.5999999999997, 565.0, 7.1545380212591985, 1.2312832174979558, 6.323102450429272], "isController": false}, {"data": ["Personal Information & Buy tickets-5", 35, 0, 0.0, 253.77142857142857, 244, 274, 254.0, 263.2, 268.4, 274.0, 7.17948717948718, 1.2277644230769231, 6.35917467948718], "isController": false}, {"data": ["Personal Information & Buy tickets-4", 35, 0, 0.0, 264.6571428571428, 245, 486, 255.0, 262.8, 393.1999999999995, 486.0, 7.012622720897616, 1.2137081121017832, 6.211375788920057], "isController": false}, {"data": ["Home Page-5", 35, 0, 0.0, 331.59999999999997, 313, 365, 327.0, 355.8, 362.59999999999997, 365.0, 40.27617951668585, 159.96408407652476, 30.364463463751438], "isController": false}, {"data": ["Personal Information & Buy tickets-1", 35, 0, 0.0, 13.685714285714289, 9, 26, 12.0, 20.4, 22.799999999999983, 26.0, 7.549611734253667, 1.916893604400345, 6.5395562580888695], "isController": false}, {"data": ["Personal Information & Buy tickets-0", 35, 0, 0.0, 386.19999999999993, 332, 1160, 359.0, 402.8, 556.7999999999968, 1160.0, 6.9818471972870535, 39.40925468781169, 6.956912028725315], "isController": false}, {"data": ["Select source and destination-4", 35, 0, 0.0, 339.68571428571425, 244, 625, 300.0, 522.0, 553.7999999999996, 625.0, 44.87179487179487, 7.756159855769231, 39.74484174679487], "isController": false}, {"data": ["Select source and destination-3", 35, 0, 0.0, 289.1714285714285, 245, 510, 261.0, 336.4, 390.7999999999994, 510.0, 52.63157894736842, 9.046052631578947, 46.61800986842105], "isController": false}, {"data": ["Select source and destination-2", 35, 0, 0.0, 285.8285714285713, 241, 531, 257.0, 357.3999999999999, 486.19999999999976, 531.0, 51.31964809384164, 8.820564516129032, 45.35574367668622], "isController": false}, {"data": ["Select source and destination-1", 35, 0, 0.0, 15.0, 9, 30, 13.0, 25.4, 29.199999999999996, 30.0, 147.05882352941177, 37.33915441176471, 127.38396139705883], "isController": false}, {"data": ["Select source and destination-5", 35, 0, 0.0, 365.1142857142857, 247, 670, 318.0, 548.2, 609.1999999999997, 670.0, 45.21963824289406, 7.7279655200258395, 40.05294129521964], "isController": false}, {"data": ["Select source and destination-0", 35, 0, 0.0, 408.8000000000001, 335, 559, 384.0, 535.4, 546.1999999999999, 559.0, 62.27758007117438, 446.2699482873665, 52.03583741103202], "isController": false}, {"data": ["Choose flight", 35, 0, 0.0, 786.5428571428572, 596, 4454, 629.0, 933.1999999999999, 1759.5999999999856, 4454.0, 7.835236176404746, 58.75749419353034, 41.44324001007388], "isController": false}]}, function(index, item){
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
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 1225, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
