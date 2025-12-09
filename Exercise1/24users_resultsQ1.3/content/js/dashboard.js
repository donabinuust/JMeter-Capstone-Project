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

    var data = {"OkPercent": 96.19047619047619, "KoPercent": 3.8095238095238093};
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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.7546296296296297, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.4791666666666667, 500, 1500, "Logout and navigate back to Home Page"], "isController": false}, {"data": [0.0, 500, 1500, "Test"], "isController": true}, {"data": [0.8958333333333334, 500, 1500, "Logout and navigate back to Home Page-0"], "isController": false}, {"data": [0.9791666666666666, 500, 1500, "Logout and navigate back to Home Page-2"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-1"], "isController": false}, {"data": [0.9375, 500, 1500, "Logout and navigate back to Home Page-4"], "isController": false}, {"data": [0.0, 500, 1500, "Home Page"], "isController": false}, {"data": [0.9375, 500, 1500, "Logout and navigate back to Home Page-3"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-3"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-2"], "isController": false}, {"data": [0.9583333333333334, 500, 1500, "Logout and navigate back to Home Page-5"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-1"], "isController": false}, {"data": [0.9166666666666666, 500, 1500, "Choose flight-0"], "isController": false}, {"data": [0.4166666666666667, 500, 1500, "Home Page-3"], "isController": false}, {"data": [0.2708333333333333, 500, 1500, "Home Page-4"], "isController": false}, {"data": [0.3958333333333333, 500, 1500, "Select source and destination"], "isController": false}, {"data": [0.2916666666666667, 500, 1500, "Home Page-1"], "isController": false}, {"data": [0.9791666666666666, 500, 1500, "Choose flight-5"], "isController": false}, {"data": [0.7708333333333334, 500, 1500, "Home Page-2"], "isController": false}, {"data": [0.9791666666666666, 500, 1500, "Choose flight-4"], "isController": false}, {"data": [0.5, 500, 1500, "Home Page-0"], "isController": false}, {"data": [0.4791666666666667, 500, 1500, "Personal Information & Buy tickets"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-3"], "isController": false}, {"data": [0.9791666666666666, 500, 1500, "Personal Information & Buy tickets-2"], "isController": false}, {"data": [0.9583333333333334, 500, 1500, "Personal Information & Buy tickets-5"], "isController": false}, {"data": [0.9583333333333334, 500, 1500, "Personal Information & Buy tickets-4"], "isController": false}, {"data": [0.3333333333333333, 500, 1500, "Home Page-5"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-1"], "isController": false}, {"data": [0.875, 500, 1500, "Personal Information & Buy tickets-0"], "isController": false}, {"data": [0.9166666666666666, 500, 1500, "Select source and destination-4"], "isController": false}, {"data": [0.9375, 500, 1500, "Select source and destination-3"], "isController": false}, {"data": [0.9583333333333334, 500, 1500, "Select source and destination-2"], "isController": false}, {"data": [0.8541666666666666, 500, 1500, "Select source and destination-1"], "isController": false}, {"data": [0.9375, 500, 1500, "Select source and destination-5"], "isController": false}, {"data": [0.7916666666666666, 500, 1500, "Select source and destination-0"], "isController": false}, {"data": [0.4791666666666667, 500, 1500, "Choose flight"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 840, 32, 3.8095238095238093, 3368.8630952380977, 9, 67554, 348.0, 7106.099999999999, 21748.949999999993, 46143.78000000007, 9.697977279024661, 172.1763480477048, 13.739319777812414], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Logout and navigate back to Home Page", 24, 0, 0.0, 851.5833333333335, 640, 1623, 777.5, 1209.0, 1520.75, 1623.0, 0.2913116306168524, 1.627533045663098, 1.4264028475711894], "isController": false}, {"data": ["Test", 24, 15, 62.5, 30805.0, 4599, 86602, 26182.5, 73785.5, 83851.75, 86602.0, 0.2770722696836758, 86.08419858289078, 6.869342656863311], "isController": true}, {"data": ["Logout and navigate back to Home Page-0", 24, 0, 0.0, 413.25, 341, 601, 377.5, 556.5, 593.25, 601.0, 0.2924796178266327, 1.3587163496106365, 0.21307597158073047], "isController": false}, {"data": ["Logout and navigate back to Home Page-2", 24, 0, 0.0, 314.04166666666674, 248, 510, 274.5, 431.0, 498.25, 510.0, 0.2933626696002934, 0.05042170883755042, 0.24523285661899522], "isController": false}, {"data": ["Logout and navigate back to Home Page-1", 24, 0, 0.0, 14.16666666666667, 9, 24, 12.0, 22.0, 23.75, 24.0, 0.2942907592701589, 0.07472226309593878, 0.24083560182460267], "isController": false}, {"data": ["Logout and navigate back to Home Page-4", 24, 0, 0.0, 349.08333333333326, 250, 1271, 270.5, 573.0, 1101.5, 1271.0, 0.2931512538323419, 0.05067165227375441, 0.2456286872931146], "isController": false}, {"data": ["Home Page", 24, 15, 62.5, 25156.04166666667, 1532, 67554, 22536.0, 57673.5, 67518.5, 67554.0, 0.3552397868561279, 82.31324759935613, 1.430499278419183], "isController": false}, {"data": ["Logout and navigate back to Home Page-3", 24, 0, 0.0, 329.66666666666674, 253, 599, 285.0, 583.5, 599.0, 599.0, 0.29338777306455754, 0.05042602349547083, 0.2458268645404203], "isController": false}, {"data": ["Choose flight-3", 24, 0, 0.0, 324.7083333333333, 250, 478, 324.5, 447.0, 477.75, 478.0, 0.2925437901485879, 0.05028096393178854, 0.25911837662575116], "isController": false}, {"data": ["Choose flight-2", 24, 0, 0.0, 304.9166666666667, 247, 480, 264.0, 447.5, 477.0, 480.0, 0.29279718914698416, 0.050324516884637904, 0.2587709532988483], "isController": false}, {"data": ["Logout and navigate back to Home Page-5", 24, 0, 0.0, 325.5416666666667, 254, 788, 282.0, 469.0, 729.25, 788.0, 0.29337701391096005, 0.05013767327579884, 0.24581784954648805], "isController": false}, {"data": ["Choose flight-1", 24, 0, 0.0, 15.666666666666668, 9, 47, 13.5, 22.5, 41.0, 47.0, 0.29375045898509217, 1.0752801530256297, 0.2538522236297765], "isController": false}, {"data": ["Choose flight-0", 24, 0, 0.0, 726.125, 340, 7551, 417.5, 669.5, 5865.25, 7551.0, 0.2925580544889377, 1.918483726458219, 0.25808343999512406], "isController": false}, {"data": ["Home Page-3", 24, 0, 0.0, 19780.875, 301, 66536, 21459.5, 56773.5, 66533.25, 66536.0, 0.36048485212610965, 13.901197110113102, 0.27141974705979544], "isController": false}, {"data": ["Home Page-4", 24, 0, 0.0, 16831.416666666668, 500, 66696, 2304.0, 43962.0, 61018.25, 66696.0, 0.35979311895659993, 44.5409124128626, 0.2705475601529121], "isController": false}, {"data": ["Select source and destination", 24, 1, 4.166666666666667, 2771.208333333333, 685, 21541, 902.5, 12234.0, 20410.0, 21541.0, 0.2912550666245965, 16.281674936591344, 1.5081954359420888], "isController": false}, {"data": ["Home Page-1", 24, 15, 62.5, 13604.749999999996, 49, 21078, 21052.0, 21073.0, 21078.0, 21078.0, 1.134161901611455, 36.785915496077685, 0.32728988469354], "isController": false}, {"data": ["Choose flight-5", 24, 0, 0.0, 330.04166666666663, 252, 543, 309.5, 446.0, 524.75, 543.0, 0.29266508139747577, 0.05001600512163893, 0.25922580940186574], "isController": false}, {"data": ["Home Page-2", 24, 0, 0.0, 5546.333333333333, 285, 43623, 355.0, 28947.5, 41837.25, 43623.0, 0.5495889532620395, 15.554333451647622, 0.41272842290869954], "isController": false}, {"data": ["Choose flight-4", 24, 0, 0.0, 296.16666666666674, 251, 508, 271.0, 366.5, 472.75, 508.0, 0.2928007612819793, 0.05061106908877963, 0.25934598679956566], "isController": false}, {"data": ["Home Page-0", 24, 0, 0.0, 932.6250000000001, 785, 1235, 921.5, 1068.5, 1199.0, 1235.0, 19.32367149758454, 89.76826690821257, 14.077596618357488], "isController": false}, {"data": ["Personal Information & Buy tickets", 24, 0, 0.0, 910.0416666666667, 637, 2255, 840.5, 1225.0, 1999.25, 2255.0, 0.29114553637499546, 1.9175136929385075, 1.5732473645263425], "isController": false}, {"data": ["Personal Information & Buy tickets-3", 24, 0, 0.0, 306.9583333333333, 249, 467, 275.5, 450.0, 465.0, 467.0, 0.29262939706151314, 0.05029567761994757, 0.25919420228007073], "isController": false}, {"data": ["Personal Information & Buy tickets-2", 24, 0, 0.0, 358.91666666666663, 247, 1372, 294.5, 492.0, 1153.75, 1372.0, 0.29298305581327216, 0.05035646271790615, 0.25893522022559695], "isController": false}, {"data": ["Personal Information & Buy tickets-5", 24, 0, 0.0, 305.16666666666663, 247, 553, 264.0, 474.0, 541.5, 553.0, 0.29309755263543547, 0.05013761846026086, 0.259608867422207], "isController": false}, {"data": ["Personal Information & Buy tickets-4", 24, 0, 0.0, 329.41666666666674, 247, 583, 289.0, 514.5, 573.5, 583.0, 0.29282219592245096, 0.050614774099876775, 0.25936497236490524], "isController": false}, {"data": ["Home Page-5", 24, 0, 0.0, 19290.75, 309, 66504, 21382.5, 43673.5, 60820.25, 66504.0, 0.36078289889059256, 1.4329141111211328, 0.2719964823667358], "isController": false}, {"data": ["Personal Information & Buy tickets-1", 24, 0, 0.0, 26.791666666666675, 9, 318, 13.5, 21.5, 244.0, 318.0, 0.2939987505053104, 0.07464812024548896, 0.2546649332990335], "isController": false}, {"data": ["Personal Information & Buy tickets-0", 24, 0, 0.0, 454.4166666666667, 344, 880, 400.0, 719.5, 840.75, 880.0, 0.2925437901485879, 1.6512725654871463, 0.2914962700666756], "isController": false}, {"data": ["Select source and destination-4", 24, 0, 0.0, 952.8333333333333, 249, 15482, 266.5, 585.5, 11760.0, 15482.0, 0.2927114840472241, 0.05059563737925651, 0.2592669101863596], "isController": false}, {"data": ["Select source and destination-3", 24, 0, 0.0, 944.0416666666666, 245, 15365, 296.5, 514.0, 11675.0, 15365.0, 0.29312619082515023, 0.050381064048072695, 0.25963423347501097], "isController": false}, {"data": ["Select source and destination-2", 24, 0, 0.0, 295.08333333333337, 248, 614, 264.5, 463.0, 613.0, 614.0, 0.35811808943999285, 0.06155154662249877, 0.31650085053046245], "isController": false}, {"data": ["Select source and destination-1", 24, 1, 4.166666666666667, 1884.25, 11, 21032, 52.0, 11094.0, 19544.0, 21032.0, 0.29415009008346504, 14.133303803421947, 0.23580122577857854], "isController": false}, {"data": ["Select source and destination-5", 24, 0, 0.0, 942.7083333333333, 246, 15393, 284.5, 507.0, 11681.5, 15393.0, 0.29302955935680014, 0.05007829383539064, 0.2595486429068532], "isController": false}, {"data": ["Select source and destination-0", 24, 0, 0.0, 574.5, 321, 1633, 415.5, 1522.5, 1607.75, 1633.0, 0.357355568790947, 2.560931916319238, 0.2986105941036331], "isController": false}, {"data": ["Choose flight", 24, 0, 0.0, 1116.125, 676, 7980, 788.5, 1076.0, 6271.0, 7980.0, 0.29131516659586093, 3.176978231018996, 1.5402862702555076], "isController": false}]}, function(index, item){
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
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to ajax.googleapis.com:80 [ajax.googleapis.com/142.251.43.42] failed: Connection timed out: connect", 16, 50.0, 1.9047619047619047], "isController": false}, {"data": ["Assertion failed", 16, 50.0, 1.9047619047619047], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 840, 32, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to ajax.googleapis.com:80 [ajax.googleapis.com/142.251.43.42] failed: Connection timed out: connect", 16, "Assertion failed", 16, "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["Home Page", 24, 15, "Assertion failed", 15, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["Select source and destination", 24, 1, "Assertion failed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Home Page-1", 24, 15, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to ajax.googleapis.com:80 [ajax.googleapis.com/142.251.43.42] failed: Connection timed out: connect", 15, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["Select source and destination-1", 24, 1, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to ajax.googleapis.com:80 [ajax.googleapis.com/142.251.43.42] failed: Connection timed out: connect", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
