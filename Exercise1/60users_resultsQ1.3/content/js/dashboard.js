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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.850925925925926, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.5, 500, 1500, "Logout and navigate back to Home Page"], "isController": false}, {"data": [0.0, 500, 1500, "Test"], "isController": true}, {"data": [0.9916666666666667, 500, 1500, "Logout and navigate back to Home Page-0"], "isController": false}, {"data": [0.9916666666666667, 500, 1500, "Logout and navigate back to Home Page-2"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-1"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-4"], "isController": false}, {"data": [0.0, 500, 1500, "Home Page"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-3"], "isController": false}, {"data": [0.9916666666666667, 500, 1500, "Choose flight-3"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-2"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-5"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-1"], "isController": false}, {"data": [0.975, 500, 1500, "Choose flight-0"], "isController": false}, {"data": [0.9416666666666667, 500, 1500, "Home Page-3"], "isController": false}, {"data": [0.5083333333333333, 500, 1500, "Home Page-4"], "isController": false}, {"data": [0.49166666666666664, 500, 1500, "Select source and destination"], "isController": false}, {"data": [1.0, 500, 1500, "Home Page-1"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-5"], "isController": false}, {"data": [0.9666666666666667, 500, 1500, "Home Page-2"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-4"], "isController": false}, {"data": [0.5, 500, 1500, "Home Page-0"], "isController": false}, {"data": [0.5, 500, 1500, "Personal Information & Buy tickets"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-3"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-2"], "isController": false}, {"data": [0.9916666666666667, 500, 1500, "Personal Information & Buy tickets-5"], "isController": false}, {"data": [0.9916666666666667, 500, 1500, "Personal Information & Buy tickets-4"], "isController": false}, {"data": [0.9583333333333334, 500, 1500, "Home Page-5"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-1"], "isController": false}, {"data": [0.975, 500, 1500, "Personal Information & Buy tickets-0"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-4"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-3"], "isController": false}, {"data": [0.9916666666666667, 500, 1500, "Select source and destination-2"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-1"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-5"], "isController": false}, {"data": [0.8666666666666667, 500, 1500, "Select source and destination-0"], "isController": false}, {"data": [0.5, 500, 1500, "Choose flight"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 2100, 0, 0.0, 389.3766666666668, 8, 2890, 259.0, 699.9000000000001, 1023.0, 2339.6899999999932, 311.8966285459676, 5508.465765631962, 451.6293349918313], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Logout and navigate back to Home Page", 60, 0, 0.0, 648.0333333333334, 586, 1302, 623.0, 704.3, 756.1999999999998, 1302.0, 28.66698518872432, 160.16184902054468, 140.36744505494505], "isController": false}, {"data": ["Test", 60, 0, 0.0, 4905.333333333332, 4261, 6711, 4855.0, 5297.3, 6026.549999999998, 6711.0, 8.920606601248885, 2757.0993160868275, 226.04968127415998], "isController": true}, {"data": ["Logout and navigate back to Home Page-0", 60, 0, 0.0, 375.4333333333333, 327, 560, 361.5, 440.2, 459.65, 560.0, 32.786885245901644, 152.31173155737704, 23.885758196721312], "isController": false}, {"data": ["Logout and navigate back to Home Page-2", 60, 0, 0.0, 267.65, 247, 930, 256.5, 264.0, 267.9, 930.0, 34.266133637921186, 5.8894917190177045, 28.644346087949746], "isController": false}, {"data": ["Logout and navigate back to Home Page-1", 60, 0, 0.0, 12.283333333333333, 8, 30, 11.0, 17.9, 22.949999999999996, 30.0, 39.94673768308921, 10.14272636484687, 32.69078728362184], "isController": false}, {"data": ["Logout and navigate back to Home Page-4", 60, 0, 0.0, 253.13333333333338, 242, 272, 253.0, 260.9, 264.95, 272.0, 34.344590726960504, 5.936516170578134, 28.77701058958214], "isController": false}, {"data": ["Home Page", 60, 0, 0.0, 2151.599999999999, 1568, 2890, 2067.5, 2531.1, 2649.3499999999995, 2890.0, 20.646937370956643, 5807.791261613902, 93.07252236751548], "isController": false}, {"data": ["Logout and navigate back to Home Page-3", 60, 0, 0.0, 254.38333333333333, 245, 266, 254.0, 262.9, 263.0, 266.0, 34.52243958573072, 5.935791858457998, 28.926028481012658], "isController": false}, {"data": ["Choose flight-3", 60, 0, 0.0, 265.5, 245, 615, 256.5, 265.0, 271.79999999999995, 615.0, 34.904013961605585, 5.99912739965096, 30.91595767888307], "isController": false}, {"data": ["Choose flight-2", 60, 0, 0.0, 259.4, 245, 388, 256.0, 267.8, 271.0, 388.0, 33.61344537815126, 5.777310924369748, 29.707195378151262], "isController": false}, {"data": ["Logout and navigate back to Home Page-5", 60, 0, 0.0, 253.45000000000005, 243, 264, 253.0, 260.0, 262.95, 264.0, 34.30531732418525, 5.862725128644939, 28.744103773584904], "isController": false}, {"data": ["Choose flight-1", 60, 0, 0.0, 21.849999999999998, 8, 322, 11.0, 18.9, 21.0, 322.0, 40.376850605652756, 10.251934724091521, 34.97486961641992], "isController": false}, {"data": ["Choose flight-0", 60, 0, 0.0, 410.5833333333334, 330, 728, 401.5, 475.5, 509.9999999999999, 728.0, 32.948929159802304, 216.06860928061505, 29.066275398132895], "isController": false}, {"data": ["Home Page-3", 60, 0, 0.0, 401.7166666666667, 299, 816, 381.5, 593.3, 663.6499999999999, 816.0, 40.76086956521739, 1571.8410326086957, 30.69006878396739], "isController": false}, {"data": ["Home Page-4", 60, 0, 0.0, 663.5166666666665, 480, 974, 665.0, 721.2, 804.65, 974.0, 31.645569620253166, 3917.5917227056966, 23.795984968354432], "isController": false}, {"data": ["Select source and destination", 60, 0, 0.0, 736.3166666666667, 596, 1534, 703.0, 876.3, 905.3499999999999, 1534.0, 34.98542274052478, 283.66435860058306, 183.42292274052477], "isController": false}, {"data": ["Home Page-1", 60, 0, 0.0, 55.31666666666666, 39, 100, 51.5, 70.9, 96.19999999999993, 100.0, 60.30150753768844, 4945.489164572864, 46.403894472361806], "isController": false}, {"data": ["Choose flight-5", 60, 0, 0.0, 257.6833333333332, 244, 489, 252.0, 261.0, 286.9999999999999, 489.0, 34.78260869565217, 5.946557971014492, 30.808423913043477], "isController": false}, {"data": ["Home Page-2", 60, 0, 0.0, 349.90000000000003, 294, 684, 313.5, 402.5, 585.6499999999997, 684.0, 46.62004662004662, 1319.4292686480187, 35.010562354312356], "isController": false}, {"data": ["Choose flight-4", 60, 0, 0.0, 252.83333333333331, 244, 264, 253.5, 259.0, 260.0, 264.0, 34.602076124567475, 5.981022923875432, 30.64851859861592], "isController": false}, {"data": ["Home Page-0", 60, 0, 0.0, 1048.8666666666668, 886, 1300, 1041.0, 1172.8, 1192.6, 1300.0, 45.0112528132033, 209.1294307951988, 32.79140097524381], "isController": false}, {"data": ["Personal Information & Buy tickets", 60, 0, 0.0, 678.6500000000002, 594, 1488, 636.0, 771.0, 1041.249999999999, 1488.0, 27.675276752767527, 182.26764298892988, 149.54739391143912], "isController": false}, {"data": ["Personal Information & Buy tickets-3", 60, 0, 0.0, 256.8666666666666, 246, 282, 256.0, 270.7, 278.9, 282.0, 34.32494279176201, 5.899599542334096, 30.403049914187644], "isController": false}, {"data": ["Personal Information & Buy tickets-2", 60, 0, 0.0, 255.8166666666667, 244, 269, 256.0, 266.0, 267.0, 269.0, 34.66204506065858, 5.957538994800693, 30.6339363084922], "isController": false}, {"data": ["Personal Information & Buy tickets-5", 60, 0, 0.0, 265.23333333333335, 243, 798, 252.0, 259.8, 271.59999999999997, 798.0, 34.602076124567475, 5.913440743944637, 30.64851859861592], "isController": false}, {"data": ["Personal Information & Buy tickets-4", 60, 0, 0.0, 269.1000000000001, 244, 1131, 255.0, 264.0, 267.0, 1131.0, 34.50258769407706, 5.963826193214491, 30.56039749856239], "isController": false}, {"data": ["Home Page-5", 60, 0, 0.0, 367.06666666666655, 255, 1225, 330.5, 367.59999999999997, 606.8, 1225.0, 31.496062992125985, 125.09227362204724, 23.74507874015748], "isController": false}, {"data": ["Personal Information & Buy tickets-1", 60, 0, 0.0, 16.400000000000002, 8, 317, 11.0, 15.899999999999999, 19.949999999999996, 317.0, 40.21447721179624, 10.21070710455764, 34.83422000670242], "isController": false}, {"data": ["Personal Information & Buy tickets-0", 60, 0, 0.0, 384.1166666666667, 337, 732, 363.0, 468.4, 527.2499999999999, 732.0, 31.5955766192733, 178.3422195892575, 31.482441416535018], "isController": false}, {"data": ["Select source and destination-4", 60, 0, 0.0, 255.53333333333336, 244, 288, 255.0, 263.8, 269.75, 288.0, 62.69592476489028, 10.841170323928946, 55.532425548589345], "isController": false}, {"data": ["Select source and destination-3", 60, 0, 0.0, 254.83333333333337, 244, 268, 255.0, 262.0, 265.84999999999997, 268.0, 62.5, 10.750325520833334, 55.35888671875], "isController": false}, {"data": ["Select source and destination-2", 60, 0, 0.0, 265.21666666666664, 243, 662, 253.0, 261.9, 325.9999999999998, 662.0, 43.859649122807014, 7.5383771929824555, 38.76267817982456], "isController": false}, {"data": ["Select source and destination-1", 60, 0, 0.0, 11.633333333333331, 8, 22, 11.0, 17.0, 19.949999999999996, 22.0, 83.91608391608392, 21.306818181818183, 72.68902972027972], "isController": false}, {"data": ["Select source and destination-5", 60, 0, 0.0, 260.1000000000001, 245, 405, 255.5, 262.0, 318.14999999999975, 405.0, 62.37006237006237, 10.663006756756758, 55.24379547817048], "isController": false}, {"data": ["Select source and destination-0", 60, 0, 0.0, 457.43333333333334, 332, 871, 442.0, 592.9, 625.6999999999999, 871.0, 57.034220532319395, 408.730394486692, 47.65847789923954], "isController": false}, {"data": ["Choose flight", 60, 0, 0.0, 690.733333333333, 588, 1039, 671.0, 769.1, 955.8999999999996, 1039.0, 28.142589118198874, 211.04559978893056, 148.85707375703564], "isController": false}]}, function(index, item){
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
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 2100, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
