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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.7864583333333334, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.5, 500, 1500, "Logout and navigate back to Home Page"], "isController": false}, {"data": [0.0, 500, 1500, "Test"], "isController": true}, {"data": [0.9583333333333334, 500, 1500, "Logout and navigate back to Home Page-0"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-2"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-1"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-4"], "isController": false}, {"data": [0.0, 500, 1500, "Home Page"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-3"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-3"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-2"], "isController": false}, {"data": [1.0, 500, 1500, "Logout and navigate back to Home Page-5"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-1"], "isController": false}, {"data": [0.9791666666666666, 500, 1500, "Choose flight-0"], "isController": false}, {"data": [0.375, 500, 1500, "Home Page-3"], "isController": false}, {"data": [0.08333333333333333, 500, 1500, "Home Page-4"], "isController": false}, {"data": [0.5, 500, 1500, "Select source and destination"], "isController": false}, {"data": [0.9583333333333334, 500, 1500, "Home Page-1"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-5"], "isController": false}, {"data": [0.7708333333333334, 500, 1500, "Home Page-2"], "isController": false}, {"data": [1.0, 500, 1500, "Choose flight-4"], "isController": false}, {"data": [0.0, 500, 1500, "Home Page-0"], "isController": false}, {"data": [0.5, 500, 1500, "Personal Information & Buy tickets"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-3"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-2"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-5"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-4"], "isController": false}, {"data": [0.20833333333333334, 500, 1500, "Home Page-5"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-1"], "isController": false}, {"data": [1.0, 500, 1500, "Personal Information & Buy tickets-0"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-4"], "isController": false}, {"data": [0.9791666666666666, 500, 1500, "Select source and destination-3"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-2"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-1"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-5"], "isController": false}, {"data": [1.0, 500, 1500, "Select source and destination-0"], "isController": false}, {"data": [0.5, 500, 1500, "Choose flight"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 840, 0, 0.0, 833.1357142857152, 8, 11360, 260.0, 3400.6, 3953.5499999999993, 7757.54, 60.89604175728577, 1075.5027095113817, 88.17805748876323], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Logout and navigate back to Home Page", 24, 0, 0.0, 665.2500000000001, 592, 1205, 609.0, 924.0, 1161.75, 1205.0, 3.51288056206089, 19.62616181206089, 17.200764783372367], "isController": false}, {"data": ["Test", 24, 0, 0.0, 9974.874999999998, 7161, 13781, 10254.5, 10750.5, 13050.75, 13781.0, 1.7403915881073242, 537.9073377447426, 44.101817440174045], "isController": true}, {"data": ["Logout and navigate back to Home Page-0", 24, 0, 0.0, 393.50000000000006, 329, 946, 348.0, 603.5, 900.25, 946.0, 3.6518563603164944, 16.96472725197809, 2.660434418746196], "isController": false}, {"data": ["Logout and navigate back to Home Page-2", 24, 0, 0.0, 265.5, 244, 465, 255.0, 275.5, 419.5, 465.0, 3.708281829419036, 0.6373609394313967, 3.099891841779975], "isController": false}, {"data": ["Logout and navigate back to Home Page-1", 24, 0, 0.0, 13.125000000000002, 8, 21, 12.0, 18.5, 20.75, 21.0, 3.8523274478330656, 0.9781300160513643, 3.152588282504013], "isController": false}, {"data": ["Logout and navigate back to Home Page-4", 24, 0, 0.0, 253.41666666666669, 244, 262, 253.5, 261.0, 261.75, 262.0, 3.7128712871287126, 0.6417756033415841, 3.1109800433168315], "isController": false}, {"data": ["Home Page", 24, 0, 0.0, 7392.916666666668, 4609, 11360, 7741.5, 7958.5, 10527.0, 11360.0, 2.111375032990235, 593.913920229612, 9.517682765901293], "isController": false}, {"data": ["Logout and navigate back to Home Page-3", 24, 0, 0.0, 254.91666666666666, 245, 269, 255.5, 262.0, 267.25, 269.0, 3.7100015458339777, 0.6376565156902149, 3.1085755139897975], "isController": false}, {"data": ["Choose flight-3", 24, 0, 0.0, 257.29166666666663, 247, 277, 256.0, 268.5, 276.25, 277.0, 3.677033859353455, 0.6319901945763751, 3.2569040140952965], "isController": false}, {"data": ["Choose flight-2", 24, 0, 0.0, 258.875, 246, 271, 260.0, 266.5, 270.0, 271.0, 3.6730945821854912, 0.6313131313131314, 3.2462408172635446], "isController": false}, {"data": ["Logout and navigate back to Home Page-5", 24, 0, 0.0, 250.79166666666663, 244, 261, 249.0, 258.0, 260.25, 261.0, 3.7145952638910384, 0.6348185265438786, 3.112424547283702], "isController": false}, {"data": ["Choose flight-1", 24, 0, 0.0, 13.291666666666666, 9, 20, 13.0, 18.5, 19.75, 20.0, 3.818008272351257, 0.9694161629016863, 3.3072005249761376], "isController": false}, {"data": ["Choose flight-0", 24, 0, 0.0, 380.91666666666663, 326, 591, 356.5, 443.5, 558.5, 591.0, 3.615546851461284, 23.709372175354023, 3.189496083157578], "isController": false}, {"data": ["Home Page-3", 24, 0, 0.0, 2284.375, 291, 3921, 3393.0, 3452.5, 3807.0, 3921.0, 5.955334987593052, 229.65357475186102, 4.483948511166253], "isController": false}, {"data": ["Home Page-4", 24, 0, 0.0, 3152.75, 622, 3723, 3667.5, 3693.0, 3716.25, 3723.0, 6.083650190114068, 753.1319312420786, 4.574619771863118], "isController": false}, {"data": ["Select source and destination", 24, 0, 0.0, 638.1250000000001, 589, 916, 620.0, 738.0, 888.75, 916.0, 3.4782608695652177, 28.20142663043478, 18.235960144927535], "isController": false}, {"data": ["Home Page-1", 24, 0, 0.0, 358.9583333333333, 44, 7103, 60.5, 112.0, 5356.5, 7103.0, 3.256886958881802, 267.10607782602796, 2.5062762925770117], "isController": false}, {"data": ["Choose flight-5", 24, 0, 0.0, 252.95833333333334, 245, 260, 254.0, 259.5, 260.0, 260.0, 3.675344563552833, 0.6287088437978561, 3.255407733537519], "isController": false}, {"data": ["Home Page-2", 24, 0, 0.0, 978.0833333333331, 289, 3432, 308.5, 3407.5, 3426.0, 3432.0, 6.717044500419815, 190.10744647355165, 5.044342989084803], "isController": false}, {"data": ["Choose flight-4", 24, 0, 0.0, 254.54166666666669, 243, 264, 255.0, 262.0, 263.5, 264.0, 3.673656819225471, 0.6349973212919026, 3.25391282718506], "isController": false}, {"data": ["Home Page-0", 24, 0, 0.0, 4025.041666666667, 3931, 4252, 3995.5, 4195.0, 4238.5, 4252.0, 5.635125616341864, 26.187191829067853, 4.105277060342803], "isController": false}, {"data": ["Personal Information & Buy tickets", 24, 0, 0.0, 632.9583333333334, 600, 814, 625.5, 653.0, 774.25, 814.0, 3.488372093023256, 22.9747683502907, 18.849927325581394], "isController": false}, {"data": ["Personal Information & Buy tickets-3", 24, 0, 0.0, 263.5, 243, 471, 253.5, 272.0, 422.25, 471.0, 3.6940126212097892, 0.6349084192704325, 3.2719428197629674], "isController": false}, {"data": ["Personal Information & Buy tickets-2", 24, 0, 0.0, 257.6666666666667, 248, 275, 257.5, 265.0, 272.75, 275.0, 3.7037037037037037, 0.6371768904320987, 3.273292824074074], "isController": false}, {"data": ["Personal Information & Buy tickets-5", 24, 0, 0.0, 251.58333333333331, 245, 260, 252.0, 256.0, 259.0, 260.0, 3.6997071065207336, 0.6322741637120395, 3.27698666563897], "isController": false}, {"data": ["Personal Information & Buy tickets-4", 24, 0, 0.0, 253.66666666666666, 246, 264, 254.0, 261.0, 264.0, 264.0, 3.6985668053629217, 0.6393030513176144, 3.2759766527970413], "isController": false}, {"data": ["Home Page-5", 24, 0, 0.0, 2728.9583333333335, 266, 3557, 3349.5, 3367.5, 3511.0, 3557.0, 6.628003314001656, 26.324306130903064, 4.9968931234465614], "isController": false}, {"data": ["Personal Information & Buy tickets-1", 24, 0, 0.0, 14.833333333333336, 9, 25, 13.5, 23.0, 24.5, 25.0, 3.8424591738712777, 0.975624399615754, 3.3283801633045145], "isController": false}, {"data": ["Personal Information & Buy tickets-0", 24, 0, 0.0, 359.0416666666667, 340, 390, 357.0, 382.0, 388.75, 390.0, 3.629764065335753, 20.4883166969147, 3.6167668632788867], "isController": false}, {"data": ["Select source and destination-4", 24, 0, 0.0, 257.75000000000006, 244, 323, 255.0, 267.5, 310.75, 323.0, 3.6708473539308657, 0.6345117008259407, 3.2514243652493118], "isController": false}, {"data": ["Select source and destination-3", 24, 0, 0.0, 265.95833333333337, 243, 503, 255.0, 269.5, 445.5, 503.0, 3.663003663003663, 0.6295787545787546, 3.2444768772893773], "isController": false}, {"data": ["Select source and destination-2", 24, 0, 0.0, 263.16666666666663, 246, 465, 254.0, 265.0, 415.25, 465.0, 3.6624446818251184, 0.6300787807111247, 3.236828551808332], "isController": false}, {"data": ["Select source and destination-1", 24, 0, 0.0, 13.583333333333332, 9, 23, 12.5, 19.5, 22.25, 23.0, 3.805295703186935, 0.9661883621373077, 3.2961887585222764], "isController": false}, {"data": ["Select source and destination-5", 24, 0, 0.0, 255.33333333333334, 247, 274, 255.0, 265.0, 272.5, 274.0, 3.665801130288682, 0.6264796853520697, 3.2469547120818696], "isController": false}, {"data": ["Select source and destination-0", 24, 0, 0.0, 351.5, 327, 406, 351.0, 370.5, 397.25, 406.0, 3.615546851461284, 25.910242166315154, 3.0211942603193735], "isController": false}, {"data": ["Choose flight", 24, 0, 0.0, 645.6249999999999, 582, 857, 625.0, 712.5, 825.25, 857.0, 3.4777568468337923, 26.08034614548616, 18.395205405013765], "isController": false}]}, function(index, item){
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
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 840, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
