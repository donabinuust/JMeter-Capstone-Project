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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.8553523035230353, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.5, 500, 1500, "Logout and navigate back to Home Page"], "isController": false}, {"data": [0.0, 500, 1500, "Test"], "isController": true}, {"data": [0.9878048780487805, 500, 1500, "Logout and navigate back to Home Page-0"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-2"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-1"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-4"], "isController": false}, {"data": [0.0, 500, 1500, "Home Page"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-3"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-3"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-2"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-5"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-1"], "isController": false}, {"data": [0.9878048780487805, 500, 1500, "Choose flight-0"], "isController": false}, {"data": [1.0, 500, 1500, "Home Page-3"], "isController": false}, {"data": [0.5, 500, 1500, "Home Page-4"], "isController": false}, {"data": [0.5, 500, 1500, "Select source and destination"], "isController": false}, {"data": [1.0, 500, 1500, "Home Page-1"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-5"], "isController": false}, {"data": [0.9878048780487805, 500, 1500, "Home Page-2"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-4"], "isController": false}, {"data": [0.5, 500, 1500, "Home Page-0"], "isController": false}, {"data": [0.5, 500, 1500, "Personal Information & Buy tickets"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-3"], "isController": false}, {"data": [0.9878048780487805, 500, 1500, "Personal Information & Buy tickets-2"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-5"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-4"], "isController": false}, {"data": [0.975609756097561, 500, 1500, "Home Page-5"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-1"], "isController": false}, {"data": [0.9878048780487805, 500, 1500, "Personal Information & Buy tickets-0"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-4"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-3"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-2"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-1"], "isController": false}, {"data": [0.9878048780487805, 500, 1500, "Select source and destination-5"], "isController": false}, {"data": [0.8902439024390244, 500, 1500, "Select source and destination-0"], "isController": false}, {"data": [0.5, 500, 1500, "Choose flight"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 1435, 0, 0.0, 372.57700348432087, 8, 2293, 260.0, 671.0, 893.0, 2025.0, 246.39423076923077, 4351.604755108173, 356.7799997853709], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Logout and navigate back to Home Page", 41, 0, 0.0, 628.5365853658535, 590, 839, 616.0, 666.2, 776.5999999999999, 839.0, 27.75897088693297, 155.08962952775897, 135.92136721394718], "isController": false}, {"data": ["Test", 41, 0, 0.0, 4583.09756097561, 4194, 5131, 4549.0, 4959.400000000001, 5076.0, 5131.0, 7.972000777756174, 2463.906872812561, 202.01115290200272], "isController": true}, {"data": ["Logout and navigate back to Home Page-0", 41, 0, 0.0, 360.0731707317073, 330, 574, 352.0, 384.20000000000005, 418.0, 574.0, 34.48275862068965, 160.18992456896552, 25.12122844827586], "isController": false}, {"data": ["Logout and navigate back to Home Page-2", 41, 0, 0.0, 259.0243902439025, 244, 312, 258.0, 267.8, 284.9, 312.0, 36.05980650835532, 6.201214819700968, 30.143744503078278], "isController": false}, {"data": ["Logout and navigate back to Home Page-1", 41, 0, 0.0, 11.853658536585366, 8, 21, 11.0, 17.60000000000001, 20.0, 21.0, 47.61904761904761, 12.09077380952381, 38.96949404761905], "isController": false}, {"data": ["Logout and navigate back to Home Page-4", 41, 0, 0.0, 254.5365853658536, 244, 271, 254.0, 260.0, 267.8, 271.0, 37.27272727272727, 6.4426491477272725, 31.230468749999996], "isController": false}, {"data": ["Home Page", 41, 0, 0.0, 1932.2926829268295, 1578, 2293, 1932.0, 2214.6, 2232.7, 2293.0, 17.695295640914978, 4977.517145689469, 79.76707488131204], "isController": false}, {"data": ["Logout and navigate back to Home Page-3", 41, 0, 0.0, 257.14634146341473, 243, 274, 258.0, 267.8, 271.9, 274.0, 36.60714285714286, 6.291852678571428, 30.67278180803571], "isController": false}, {"data": ["Choose flight-3", 41, 0, 0.0, 256.0731707317073, 245, 268, 256.0, 263.0, 265.9, 268.0, 52.36270753512133, 8.999840357598979, 46.3798591155811], "isController": false}, {"data": ["Choose flight-2", 41, 0, 0.0, 257.2439024390245, 244, 270, 257.0, 265.8, 268.9, 270.0, 52.97157622739018, 9.10953649870801, 46.81569969315245], "isController": false}, {"data": ["Logout and navigate back to Home Page-5", 41, 0, 0.0, 256.0731707317073, 243, 422, 252.0, 259.6, 263.7, 422.0, 37.27272727272727, 6.369850852272727, 31.230468749999996], "isController": false}, {"data": ["Choose flight-1", 41, 0, 0.0, 11.585365853658534, 8, 19, 11.0, 16.60000000000001, 19.0, 19.0, 76.49253731343283, 19.421933302238806, 66.25867245802239], "isController": false}, {"data": ["Choose flight-0", 41, 0, 0.0, 381.6341463414634, 334, 568, 366.0, 443.20000000000005, 477.8, 568.0, 46.015712682379345, 301.7578125, 40.59146148989899], "isController": false}, {"data": ["Home Page-3", 41, 0, 0.0, 377.90243902439033, 312, 452, 384.0, 426.0, 446.8, 452.0, 39.0104662226451, 1504.3411037107517, 29.372138142245483], "isController": false}, {"data": ["Home Page-4", 41, 0, 0.0, 674.7804878048781, 542, 972, 678.0, 721.6, 801.4, 972.0, 28.873239436619716, 3574.3886168573945, 21.711322623239436], "isController": false}, {"data": ["Select source and destination", 41, 0, 0.0, 724.0975609756099, 599, 1137, 690.0, 875.0, 1060.1999999999998, 1137.0, 35.68320278503046, 289.30132860095733, 187.07928769582244], "isController": false}, {"data": ["Home Page-1", 41, 0, 0.0, 65.51219512195121, 37, 156, 59.0, 94.4, 117.19999999999997, 156.0, 56.94444444444444, 4670.167371961806, 43.82052951388889], "isController": false}, {"data": ["Choose flight-5", 41, 0, 0.0, 253.14634146341464, 244, 283, 253.0, 261.0, 265.7, 283.0, 52.69922879177378, 9.006215857969151, 46.677930189588686], "isController": false}, {"data": ["Home Page-2", 41, 0, 0.0, 333.97560975609764, 295, 512, 313.0, 385.0, 397.9, 512.0, 39.537126325940214, 1118.9739407545806, 29.69145521938284], "isController": false}, {"data": ["Choose flight-4", 41, 0, 0.0, 254.7317073170732, 245, 270, 254.0, 263.0, 264.9, 270.0, 52.63157894736842, 9.097450657894736, 46.61800986842105], "isController": false}, {"data": ["Home Page-0", 41, 0, 0.0, 918.7073170731707, 795, 1084, 911.0, 1018.4000000000001, 1038.4, 1084.0, 37.10407239819005, 172.37786340497738, 27.03089649321267], "isController": false}, {"data": ["Personal Information & Buy tickets", 41, 0, 0.0, 652.9512195121952, 594, 1247, 631.0, 673.4, 857.9999999999998, 1247.0, 27.242524916943523, 179.41756644518273, 147.2091725498339], "isController": false}, {"data": ["Personal Information & Buy tickets-3", 41, 0, 0.0, 256.7560975609756, 243, 273, 256.0, 266.8, 270.6, 273.0, 55.78231292517007, 9.587585034013605, 49.40874787414966], "isController": false}, {"data": ["Personal Information & Buy tickets-2", 41, 0, 0.0, 271.0731707317073, 246, 893, 256.0, 265.8, 266.9, 893.0, 36.8705035971223, 6.337117805755395, 32.585747808003596], "isController": false}, {"data": ["Personal Information & Buy tickets-5", 41, 0, 0.0, 251.63414634146343, 239, 268, 252.0, 258.8, 261.9, 268.0, 55.93451568894952, 9.559121333560709, 49.543560283083224], "isController": false}, {"data": ["Personal Information & Buy tickets-4", 41, 0, 0.0, 253.8048780487805, 243, 276, 252.0, 261.8, 274.09999999999997, 276.0, 55.55555555555555, 9.602864583333334, 49.20789930555556], "isController": false}, {"data": ["Home Page-5", 41, 0, 0.0, 353.90243902439033, 254, 579, 337.0, 419.40000000000003, 542.3999999999999, 579.0, 41.96519959058342, 166.67233079580348, 31.63782625383828], "isController": false}, {"data": ["Personal Information & Buy tickets-1", 41, 0, 0.0, 17.365853658536583, 8, 233, 11.0, 19.800000000000004, 24.499999999999993, 233.0, 84.18891170431212, 21.376090862423, 72.92535613449692], "isController": false}, {"data": ["Personal Information & Buy tickets-0", 41, 0, 0.0, 370.4390243902441, 334, 605, 360.0, 405.6, 426.79999999999995, 605.0, 47.18066743383199, 266.312751726122, 47.01210083429229], "isController": false}, {"data": ["Select source and destination-4", 41, 0, 0.0, 260.80487804878044, 242, 485, 255.0, 266.40000000000003, 270.0, 485.0, 54.81283422459893, 9.474484040775401, 48.55003968917112], "isController": false}, {"data": ["Select source and destination-3", 41, 0, 0.0, 254.65853658536588, 242, 283, 254.0, 266.0, 272.4, 283.0, 73.7410071942446, 12.681261241007194, 65.31552102068345], "isController": false}, {"data": ["Select source and destination-2", 41, 0, 0.0, 254.3658536585366, 243, 265, 254.0, 263.8, 264.9, 265.0, 73.7410071942446, 12.67423561151079, 65.17149561600719], "isController": false}, {"data": ["Select source and destination-1", 41, 0, 0.0, 19.682926829268293, 8, 310, 11.0, 20.0, 20.9, 310.0, 109.04255319148936, 27.686585771276597, 94.45385222739361], "isController": false}, {"data": ["Select source and destination-5", 41, 0, 0.0, 269.6829268292683, 246, 626, 256.0, 265.6, 452.3999999999997, 626.0, 50.99502487562189, 8.714970071517412, 45.16844488495025], "isController": false}, {"data": ["Select source and destination-0", 41, 0, 0.0, 438.9268292682927, 334, 625, 413.0, 593.6, 614.4, 625.0, 64.46540880503144, 461.958591293239, 53.86448506289308], "isController": false}, {"data": ["Choose flight", 41, 0, 0.0, 645.2195121951222, 598, 835, 633.0, 708.0, 742.6, 835.0, 35.714285714285715, 267.82907093858887, 188.90529725609758], "isController": false}]}, function(index, item){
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
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 1435, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
