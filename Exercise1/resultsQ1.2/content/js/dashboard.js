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

    var data = {"OkPercent": 99.86374653987923, "KoPercent": 0.1362534601207636};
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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.8811901209086979, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.49067540322580644, 500, 1500, "Logout and navigate back to Home Page"], "isController": false}, {"data": [0.0, 500, 1500, "Test"], "isController": true}, {"data": [0.9921875, 500, 1500, "Logout and navigate back to Home Page-0"], "isController": false}, {"data": [0.9909274193548387, 500, 1500, "Logout and navigate back to Home Page-2"], "isController": false}, {"data": [0.9939516129032258, 500, 1500, "Logout and navigate back to Home Page-1"], "isController": false}, {"data": [0.9901713709677419, 500, 1500, "Logout and navigate back to Home Page-4"], "isController": false}, {"data": [0.4802795806290564, 500, 1500, "Home Page"], "isController": false}, {"data": [0.9909274193548387, 500, 1500, "Logout and navigate back to Home Page-3"], "isController": false}, {"data": [0.9942240080361627, 500, 1500, "Choose flight-3"], "isController": false}, {"data": [0.9947262682069312, 500, 1500, "Choose flight-2"], "isController": false}, {"data": [0.9879032258064516, 500, 1500, "Logout and navigate back to Home Page-5"], "isController": false}, {"data": [0.994475138121547, 500, 1500, "Choose flight-1"], "isController": false}, {"data": [0.9922149673530889, 500, 1500, "Choose flight-0"], "isController": false}, {"data": [0.982526210683974, 500, 1500, "Home Page-3"], "isController": false}, {"data": [0.5571642536195707, 500, 1500, "Home Page-4"], "isController": false}, {"data": [0.4864729458917836, 500, 1500, "Select source and destination"], "isController": false}, {"data": [0.9882675986020969, 500, 1500, "Home Page-1"], "isController": false}, {"data": [0.9899547965846308, 500, 1500, "Choose flight-5"], "isController": false}, {"data": [0.9847728407388917, 500, 1500, "Home Page-2"], "isController": false}, {"data": [0.9964841788046208, 500, 1500, "Choose flight-4"], "isController": false}, {"data": [0.9822765851223165, 500, 1500, "Home Page-0"], "isController": false}, {"data": [0.4894366197183099, 500, 1500, "Personal Information & Buy tickets"], "isController": false}, {"data": [0.993963782696177, 500, 1500, "Personal Information & Buy tickets-3"], "isController": false}, {"data": [0.9947183098591549, 500, 1500, "Personal Information & Buy tickets-2"], "isController": false}, {"data": [0.9881790744466801, 500, 1500, "Personal Information & Buy tickets-5"], "isController": false}, {"data": [0.9932092555331992, 500, 1500, "Personal Information & Buy tickets-4"], "isController": false}, {"data": [0.9815277084373439, 500, 1500, "Home Page-5"], "isController": false}, {"data": [0.9957243460764588, 500, 1500, "Personal Information & Buy tickets-1"], "isController": false}, {"data": [0.9909456740442656, 500, 1500, "Personal Information & Buy tickets-0"], "isController": false}, {"data": [0.9947342026078235, 500, 1500, "Select source and destination-4"], "isController": false}, {"data": [0.9902206619859579, 500, 1500, "Select source and destination-3"], "isController": false}, {"data": [0.9892176529588766, 500, 1500, "Select source and destination-2"], "isController": false}, {"data": [0.9924774322968907, 500, 1500, "Select source and destination-1"], "isController": false}, {"data": [0.984704112337011, 500, 1500, "Select source and destination-5"], "isController": false}, {"data": [0.9922266800401204, 500, 1500, "Select source and destination-0"], "isController": false}, {"data": [0.4907128514056225, 500, 1500, "Choose flight"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 69723, 95, 0.1362534601207636, 510.4696011359165, 7, 84552, 259.0, 613.0, 647.0, 1166.9900000000016, 107.76818780410899, 1913.0813986274716, 155.8767950931416], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Logout and navigate back to Home Page", 1984, 7, 0.3528225806451613, 1039.8392137096753, 570, 84477, 610.0, 651.0, 817.0, 7148.85000000006, 3.455073594460737, 19.33680755401165, 16.907703826920667], "isController": false}, {"data": ["Test", 1984, 32, 1.6129032258064515, 5962.086693548386, 3165, 229292, 3400.0, 4200.0, 6654.0, 82324.20000000026, 3.3060825920754002, 1022.0252169512553, 83.67536383676384], "isController": true}, {"data": ["Logout and navigate back to Home Page-0", 1984, 0, 0.0, 473.34929435483883, 313, 78597, 346.0, 368.0, 382.75, 587.5000000000009, 3.4566326752838568, 16.058052296813937, 2.518210913829841], "isController": false}, {"data": ["Logout and navigate back to Home Page-2", 1984, 0, 0.0, 398.4974798387099, 242, 45410, 255.5, 264.0, 268.0, 574.0500000000061, 3.4572229647429475, 0.5944620502691371, 2.890022322089808], "isController": false}, {"data": ["Logout and navigate back to Home Page-1", 1984, 6, 0.3024193548387097, 89.00856854838702, 8, 21052, 11.0, 19.0, 21.0, 45.15000000000009, 3.458621188587247, 0.9057886634712772, 2.821835411731071], "isController": false}, {"data": ["Logout and navigate back to Home Page-4", 1984, 0, 0.0, 382.57006048387063, 242, 64476, 256.0, 266.0, 271.0, 990.1500000000055, 3.4571928430532033, 0.5977717747387937, 2.8967494720113756], "isController": false}, {"data": ["Home Page", 2003, 5, 0.24962556165751373, 1675.326010983522, 787, 84528, 935.0, 993.0, 1198.3999999999996, 44166.44, 3.2854162292672684, 923.6959521069188, 14.80380932673571], "isController": false}, {"data": ["Logout and navigate back to Home Page-3", 1984, 0, 0.0, 386.55997983870935, 241, 66455, 254.0, 264.0, 268.0, 625.5000000000027, 3.45718681877824, 0.5945170959979229, 2.8967444243278613], "isController": false}, {"data": ["Choose flight-3", 1991, 4, 0.20090406830738322, 434.63284781516853, 241, 84155, 255.0, 264.0, 268.0, 478.47999999999956, 3.4599971499772346, 0.6138912651146787, 3.0585084068068626], "isController": false}, {"data": ["Choose flight-2", 1991, 4, 0.20090406830738322, 458.9914615770961, 240, 84174, 255.0, 265.0, 268.0, 463.2399999999998, 3.459924997306437, 0.6139531337432182, 3.051700536953076], "isController": false}, {"data": ["Logout and navigate back to Home Page-5", 1984, 1, 0.05040322580645161, 474.75302419354847, 240, 84128, 253.0, 261.0, 267.0, 1338.4000000000015, 3.4572350135658136, 0.5958595297881571, 2.8953247333015026], "isController": false}, {"data": ["Choose flight-1", 1991, 7, 0.3515821195379206, 96.63987945755896, 7, 21052, 11.0, 19.0, 21.0, 232.15999999999985, 3.352252541970505, 1.019422933970222, 2.893466511780028], "isController": false}, {"data": ["Choose flight-0", 1991, 0, 0.0, 408.3068809643397, 321, 22476, 351.0, 374.0, 385.39999999999986, 739.6399999999976, 3.459438045478318, 22.686050472545162, 3.0517800831889725], "isController": false}, {"data": ["Home Page-3", 2003, 0, 0.0, 447.7144283574638, 248, 57480, 308.0, 326.0, 335.0, 1962.6000000000213, 3.373314605795432, 130.08377999648016, 2.5398687119807404], "isController": false}, {"data": ["Home Page-4", 2003, 1, 0.04992511233150274, 748.4947578632061, 454, 84131, 589.0, 623.0, 644.1999999999998, 2570.6400000000185, 3.4261337201346507, 423.93476572388835, 2.575005740869345], "isController": false}, {"data": ["Select source and destination", 1996, 11, 0.5511022044088176, 1177.4373747494992, 570, 84552, 608.0, 647.0, 811.1999999999989, 15729.949999999995, 3.4586487011006684, 28.228408638759216, 18.09651009068556], "isController": false}, {"data": ["Home Page-1", 2003, 2, 0.09985022466300549, 102.83374937593601, 10, 21033, 16.0, 32.0, 45.0, 1505.440000000015, 3.3763567374583436, 276.6385837174859, 2.595617700082428], "isController": false}, {"data": ["Choose flight-5", 1991, 5, 0.25113008538422904, 614.6976393771976, 240, 84174, 252.0, 261.0, 265.0, 837.9999999999618, 3.200527259136613, 0.5751842217100557, 2.827587869824863], "isController": false}, {"data": ["Home Page-2", 2003, 0, 0.0, 372.19520718921615, 248, 21429, 295.0, 311.0, 317.79999999999995, 1385.6400000000003, 3.374530800385468, 95.50534429259103, 2.5341935405238525], "isController": false}, {"data": ["Choose flight-4", 1991, 1, 0.050226017076845805, 334.2807634354599, 240, 84174, 255.0, 266.0, 269.0, 331.47999999999956, 3.4599791115274128, 0.8179703941308953, 3.062960872562939], "isController": false}, {"data": ["Home Page-0", 2003, 0, 0.0, 752.5576635047403, 313, 43805, 345.0, 369.0, 385.79999999999995, 15846.32, 3.338834158457102, 15.510827600702607, 2.432392853719725], "isController": false}, {"data": ["Personal Information & Buy tickets", 1988, 8, 0.4024144869215292, 1014.0110663983908, 579, 84513, 616.0, 656.0, 819.0, 3775.8599999999774, 3.41416500652607, 22.533574241559045, 18.433864976364465], "isController": false}, {"data": ["Personal Information & Buy tickets-3", 1988, 0, 0.0, 299.9154929577464, 241, 42439, 255.0, 264.0, 268.0, 483.3199999999988, 3.459569328864433, 0.5948785909563934, 3.0642865051562893], "isController": false}, {"data": ["Personal Information & Buy tickets-2", 1988, 1, 0.05030181086519115, 324.3898390342049, 241, 84165, 255.0, 265.0, 269.0, 489.0, 3.45961147240577, 0.599635828797089, 3.0560287683530825], "isController": false}, {"data": ["Personal Information & Buy tickets-5", 1988, 4, 0.2012072434607646, 503.51609657947625, 240, 84166, 253.0, 261.0, 266.0, 1329.2199999999998, 3.4163828273489347, 0.6028788460084343, 3.019945798433413], "isController": false}, {"data": ["Personal Information & Buy tickets-4", 1988, 1, 0.05030181086519115, 355.8199195171026, 241, 84166, 255.0, 265.0, 269.0, 561.6499999999985, 3.4596355548903897, 0.6029828643189409, 3.0628037432325668], "isController": false}, {"data": ["Home Page-5", 2003, 2, 0.09985022466300549, 529.3844233649534, 241, 84174, 254.0, 263.0, 274.5999999999999, 7351.64, 3.3748435154311056, 13.400480302847134, 2.541775114193719], "isController": false}, {"data": ["Personal Information & Buy tickets-1", 1988, 4, 0.2012072434607646, 65.40241448692132, 7, 21052, 11.0, 19.0, 21.0, 63.2199999999998, 3.461026887373867, 0.8977041889436905, 2.9919471932255797], "isController": false}, {"data": ["Personal Information & Buy tickets-0", 1988, 0, 0.0, 473.2842052313878, 322, 66520, 352.0, 374.0, 389.54999999999995, 738.8599999999974, 3.458865081643483, 19.523964286957053, 3.4464803889265863], "isController": false}, {"data": ["Select source and destination-4", 1994, 1, 0.05015045135406219, 348.922266800401, 241, 84163, 255.0, 265.0, 269.0, 461.2499999999998, 3.4572618971247855, 0.6025067749502824, 3.0607069869763177], "isController": false}, {"data": ["Select source and destination-3", 1994, 1, 0.05015045135406219, 409.256268806419, 241, 84127, 255.0, 265.0, 270.0, 1134.049999999999, 3.4607721305443513, 0.5998625817247281, 3.0638145895453093], "isController": false}, {"data": ["Select source and destination-2", 1994, 1, 0.05015045135406219, 419.3911735205631, 241, 84163, 255.0, 266.0, 270.0, 1320.1499999999999, 3.458713129753779, 0.5994379347241616, 3.055239849028213], "isController": false}, {"data": ["Select source and destination-1", 1994, 6, 0.30090270812437314, 102.40722166499488, 8, 21054, 11.0, 19.0, 21.0, 281.9499999999646, 3.4605138706906278, 1.0478554689872703, 2.98843056085836], "isController": false}, {"data": ["Select source and destination-5", 1994, 3, 0.15045135406218657, 609.2678034102294, 240, 84167, 253.0, 263.0, 270.0, 3351.2999999999997, 3.4586711348396073, 0.6121466581067158, 3.058736199030566], "isController": false}, {"data": ["Select source and destination-0", 1994, 0, 0.0, 384.81494483450297, 315, 63574, 344.0, 365.0, 377.0, 575.4999999999995, 3.460291677946454, 24.79776846219189, 2.891445360493326], "isController": false}, {"data": ["Choose flight", 1992, 9, 0.45180722891566266, 1148.8348393574288, 579, 84514, 615.0, 648.7, 701.0, 9474.40999999936, 3.2003238882007334, 24.419705955181005, 16.88925163058671], "isController": false}]}, function(index, item){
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
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.32.21, blazedemo.com/216.239.34.21, blazedemo.com/216.239.38.21, blazedemo.com/216.239.36.21] failed: Connection timed out: connect", 4, 4.2105263157894735, 0.0057369877945584674], "isController": false}, {"data": ["Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to ajax.googleapis.com:80 [ajax.googleapis.com/142.251.221.106] failed: Connection timed out: connect", 16, 16.842105263157894, 0.02294795117823387], "isController": false}, {"data": ["Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.38.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21] failed: Connection timed out: connect", 21, 22.105263157894736, 0.03011918592143195], "isController": false}, {"data": ["Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to ajax.googleapis.com:80 [ajax.googleapis.com/142.250.77.106] failed: Connection timed out: connect", 9, 9.473684210526315, 0.012908222537756552], "isController": false}, {"data": ["Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21, blazedemo.com/216.239.38.21] failed: Connection timed out: connect", 8, 8.421052631578947, 0.011473975589116935], "isController": false}, {"data": ["Assertion failed", 37, 38.94736842105263, 0.05306713709966582], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 69723, 95, "Assertion failed", 37, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.38.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21] failed: Connection timed out: connect", 21, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to ajax.googleapis.com:80 [ajax.googleapis.com/142.251.221.106] failed: Connection timed out: connect", 16, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to ajax.googleapis.com:80 [ajax.googleapis.com/142.250.77.106] failed: Connection timed out: connect", 9, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21, blazedemo.com/216.239.38.21] failed: Connection timed out: connect", 8], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": ["Logout and navigate back to Home Page", 1984, 7, "Assertion failed", 7, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["Logout and navigate back to Home Page-1", 1984, 6, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to ajax.googleapis.com:80 [ajax.googleapis.com/142.251.221.106] failed: Connection timed out: connect", 5, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to ajax.googleapis.com:80 [ajax.googleapis.com/142.250.77.106] failed: Connection timed out: connect", 1, "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["Home Page", 2003, 5, "Assertion failed", 5, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["Choose flight-3", 1991, 4, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.38.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21] failed: Connection timed out: connect", 2, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.32.21, blazedemo.com/216.239.34.21, blazedemo.com/216.239.38.21, blazedemo.com/216.239.36.21] failed: Connection timed out: connect", 1, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21, blazedemo.com/216.239.38.21] failed: Connection timed out: connect", 1, "", "", "", ""], "isController": false}, {"data": ["Choose flight-2", 1991, 4, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.38.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21] failed: Connection timed out: connect", 2, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.32.21, blazedemo.com/216.239.34.21, blazedemo.com/216.239.38.21, blazedemo.com/216.239.36.21] failed: Connection timed out: connect", 1, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21, blazedemo.com/216.239.38.21] failed: Connection timed out: connect", 1, "", "", "", ""], "isController": false}, {"data": ["Logout and navigate back to Home Page-5", 1984, 1, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.38.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21] failed: Connection timed out: connect", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Choose flight-1", 1991, 7, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to ajax.googleapis.com:80 [ajax.googleapis.com/142.250.77.106] failed: Connection timed out: connect", 4, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to ajax.googleapis.com:80 [ajax.googleapis.com/142.251.221.106] failed: Connection timed out: connect", 3, "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["Home Page-4", 2003, 1, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.38.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21] failed: Connection timed out: connect", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Select source and destination", 1996, 11, "Assertion failed", 9, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.38.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21] failed: Connection timed out: connect", 2, "", "", "", "", "", ""], "isController": false}, {"data": ["Home Page-1", 2003, 2, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to ajax.googleapis.com:80 [ajax.googleapis.com/142.251.221.106] failed: Connection timed out: connect", 1, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to ajax.googleapis.com:80 [ajax.googleapis.com/142.250.77.106] failed: Connection timed out: connect", 1, "", "", "", "", "", ""], "isController": false}, {"data": ["Choose flight-5", 1991, 5, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.32.21, blazedemo.com/216.239.34.21, blazedemo.com/216.239.38.21, blazedemo.com/216.239.36.21] failed: Connection timed out: connect", 2, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.38.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21] failed: Connection timed out: connect", 2, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21, blazedemo.com/216.239.38.21] failed: Connection timed out: connect", 1, "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["Choose flight-4", 1991, 1, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.38.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21] failed: Connection timed out: connect", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["Personal Information & Buy tickets", 1988, 8, "Assertion failed", 8, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["Personal Information & Buy tickets-2", 1988, 1, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.38.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21] failed: Connection timed out: connect", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Personal Information & Buy tickets-5", 1988, 4, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.38.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21] failed: Connection timed out: connect", 3, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21, blazedemo.com/216.239.38.21] failed: Connection timed out: connect", 1, "", "", "", "", "", ""], "isController": false}, {"data": ["Personal Information & Buy tickets-4", 1988, 1, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.38.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21] failed: Connection timed out: connect", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Home Page-5", 2003, 2, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.38.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21] failed: Connection timed out: connect", 2, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Personal Information & Buy tickets-1", 1988, 4, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to ajax.googleapis.com:80 [ajax.googleapis.com/142.251.221.106] failed: Connection timed out: connect", 2, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to ajax.googleapis.com:80 [ajax.googleapis.com/142.250.77.106] failed: Connection timed out: connect", 2, "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["Select source and destination-4", 1994, 1, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21, blazedemo.com/216.239.38.21] failed: Connection timed out: connect", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Select source and destination-3", 1994, 1, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21, blazedemo.com/216.239.38.21] failed: Connection timed out: connect", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Select source and destination-2", 1994, 1, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21, blazedemo.com/216.239.38.21] failed: Connection timed out: connect", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Select source and destination-1", 1994, 6, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to ajax.googleapis.com:80 [ajax.googleapis.com/142.251.221.106] failed: Connection timed out: connect", 5, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to ajax.googleapis.com:80 [ajax.googleapis.com/142.250.77.106] failed: Connection timed out: connect", 1, "", "", "", "", "", ""], "isController": false}, {"data": ["Select source and destination-5", 1994, 3, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.38.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21] failed: Connection timed out: connect", 2, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21, blazedemo.com/216.239.38.21] failed: Connection timed out: connect", 1, "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["Choose flight", 1992, 9, "Assertion failed", 8, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to blazedemo.com:443 [blazedemo.com/216.239.34.21, blazedemo.com/216.239.38.21, blazedemo.com/216.239.32.21, blazedemo.com/216.239.36.21] failed: Connection timed out: connect", 1, "", "", "", "", "", ""], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
