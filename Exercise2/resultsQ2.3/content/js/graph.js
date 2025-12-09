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
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 0.0, "minX": 0.0, "maxY": 65916.0, "series": [{"data": [[0.0, 0.0], [0.1, 0.0], [0.2, 0.0], [0.3, 0.0], [0.4, 0.0], [0.5, 0.0], [0.6, 0.0], [0.7, 0.0], [0.8, 0.0], [0.9, 0.0], [1.0, 0.0], [1.1, 0.0], [1.2, 0.0], [1.3, 0.0], [1.4, 0.0], [1.5, 0.0], [1.6, 0.0], [1.7, 0.0], [1.8, 0.0], [1.9, 0.0], [2.0, 0.0], [2.1, 0.0], [2.2, 0.0], [2.3, 0.0], [2.4, 0.0], [2.5, 0.0], [2.6, 0.0], [2.7, 0.0], [2.8, 0.0], [2.9, 0.0], [3.0, 0.0], [3.1, 0.0], [3.2, 0.0], [3.3, 0.0], [3.4, 0.0], [3.5, 0.0], [3.6, 0.0], [3.7, 0.0], [3.8, 0.0], [3.9, 0.0], [4.0, 0.0], [4.1, 0.0], [4.2, 0.0], [4.3, 0.0], [4.4, 0.0], [4.5, 0.0], [4.6, 0.0], [4.7, 0.0], [4.8, 0.0], [4.9, 0.0], [5.0, 0.0], [5.1, 0.0], [5.2, 0.0], [5.3, 0.0], [5.4, 0.0], [5.5, 0.0], [5.6, 0.0], [5.7, 0.0], [5.8, 0.0], [5.9, 0.0], [6.0, 0.0], [6.1, 0.0], [6.2, 0.0], [6.3, 0.0], [6.4, 0.0], [6.5, 0.0], [6.6, 0.0], [6.7, 0.0], [6.8, 0.0], [6.9, 0.0], [7.0, 0.0], [7.1, 0.0], [7.2, 0.0], [7.3, 0.0], [7.4, 0.0], [7.5, 0.0], [7.6, 0.0], [7.7, 0.0], [7.8, 0.0], [7.9, 0.0], [8.0, 0.0], [8.1, 0.0], [8.2, 0.0], [8.3, 0.0], [8.4, 0.0], [8.5, 0.0], [8.6, 0.0], [8.7, 0.0], [8.8, 0.0], [8.9, 0.0], [9.0, 0.0], [9.1, 0.0], [9.2, 0.0], [9.3, 0.0], [9.4, 0.0], [9.5, 0.0], [9.6, 0.0], [9.7, 0.0], [9.8, 0.0], [9.9, 0.0], [10.0, 0.0], [10.1, 0.0], [10.2, 0.0], [10.3, 0.0], [10.4, 0.0], [10.5, 0.0], [10.6, 0.0], [10.7, 0.0], [10.8, 0.0], [10.9, 0.0], [11.0, 0.0], [11.1, 0.0], [11.2, 0.0], [11.3, 0.0], [11.4, 0.0], [11.5, 0.0], [11.6, 0.0], [11.7, 0.0], [11.8, 0.0], [11.9, 0.0], [12.0, 0.0], [12.1, 0.0], [12.2, 0.0], [12.3, 0.0], [12.4, 0.0], [12.5, 0.0], [12.6, 0.0], [12.7, 0.0], [12.8, 0.0], [12.9, 0.0], [13.0, 0.0], [13.1, 0.0], [13.2, 0.0], [13.3, 0.0], [13.4, 0.0], [13.5, 0.0], [13.6, 0.0], [13.7, 0.0], [13.8, 0.0], [13.9, 0.0], [14.0, 0.0], [14.1, 0.0], [14.2, 0.0], [14.3, 0.0], [14.4, 0.0], [14.5, 0.0], [14.6, 0.0], [14.7, 0.0], [14.8, 0.0], [14.9, 0.0], [15.0, 0.0], [15.1, 0.0], [15.2, 0.0], [15.3, 0.0], [15.4, 0.0], [15.5, 0.0], [15.6, 0.0], [15.7, 0.0], [15.8, 0.0], [15.9, 0.0], [16.0, 0.0], [16.1, 0.0], [16.2, 0.0], [16.3, 0.0], [16.4, 0.0], [16.5, 0.0], [16.6, 0.0], [16.7, 0.0], [16.8, 0.0], [16.9, 0.0], [17.0, 0.0], [17.1, 0.0], [17.2, 0.0], [17.3, 0.0], [17.4, 0.0], [17.5, 0.0], [17.6, 0.0], [17.7, 0.0], [17.8, 0.0], [17.9, 0.0], [18.0, 0.0], [18.1, 0.0], [18.2, 0.0], [18.3, 0.0], [18.4, 0.0], [18.5, 0.0], [18.6, 0.0], [18.7, 0.0], [18.8, 0.0], [18.9, 0.0], [19.0, 0.0], [19.1, 0.0], [19.2, 0.0], [19.3, 0.0], [19.4, 0.0], [19.5, 0.0], [19.6, 0.0], [19.7, 0.0], [19.8, 0.0], [19.9, 0.0], [20.0, 0.0], [20.1, 0.0], [20.2, 0.0], [20.3, 0.0], [20.4, 0.0], [20.5, 0.0], [20.6, 0.0], [20.7, 0.0], [20.8, 0.0], [20.9, 0.0], [21.0, 0.0], [21.1, 0.0], [21.2, 0.0], [21.3, 0.0], [21.4, 0.0], [21.5, 0.0], [21.6, 0.0], [21.7, 0.0], [21.8, 0.0], [21.9, 0.0], [22.0, 0.0], [22.1, 0.0], [22.2, 0.0], [22.3, 0.0], [22.4, 0.0], [22.5, 0.0], [22.6, 0.0], [22.7, 0.0], [22.8, 0.0], [22.9, 0.0], [23.0, 0.0], [23.1, 0.0], [23.2, 0.0], [23.3, 0.0], [23.4, 0.0], [23.5, 0.0], [23.6, 0.0], [23.7, 0.0], [23.8, 0.0], [23.9, 0.0], [24.0, 0.0], [24.1, 0.0], [24.2, 0.0], [24.3, 0.0], [24.4, 0.0], [24.5, 0.0], [24.6, 0.0], [24.7, 0.0], [24.8, 0.0], [24.9, 0.0], [25.0, 0.0], [25.1, 0.0], [25.2, 0.0], [25.3, 0.0], [25.4, 0.0], [25.5, 0.0], [25.6, 0.0], [25.7, 0.0], [25.8, 0.0], [25.9, 0.0], [26.0, 0.0], [26.1, 0.0], [26.2, 0.0], [26.3, 0.0], [26.4, 0.0], [26.5, 0.0], [26.6, 0.0], [26.7, 0.0], [26.8, 0.0], [26.9, 0.0], [27.0, 0.0], [27.1, 0.0], [27.2, 0.0], [27.3, 0.0], [27.4, 0.0], [27.5, 0.0], [27.6, 0.0], [27.7, 0.0], [27.8, 0.0], [27.9, 0.0], [28.0, 0.0], [28.1, 0.0], [28.2, 0.0], [28.3, 0.0], [28.4, 0.0], [28.5, 0.0], [28.6, 0.0], [28.7, 0.0], [28.8, 0.0], [28.9, 0.0], [29.0, 0.0], [29.1, 0.0], [29.2, 0.0], [29.3, 0.0], [29.4, 0.0], [29.5, 0.0], [29.6, 0.0], [29.7, 0.0], [29.8, 0.0], [29.9, 0.0], [30.0, 0.0], [30.1, 0.0], [30.2, 0.0], [30.3, 0.0], [30.4, 0.0], [30.5, 0.0], [30.6, 0.0], [30.7, 0.0], [30.8, 0.0], [30.9, 0.0], [31.0, 0.0], [31.1, 0.0], [31.2, 0.0], [31.3, 0.0], [31.4, 0.0], [31.5, 0.0], [31.6, 0.0], [31.7, 0.0], [31.8, 0.0], [31.9, 0.0], [32.0, 0.0], [32.1, 0.0], [32.2, 0.0], [32.3, 0.0], [32.4, 0.0], [32.5, 0.0], [32.6, 0.0], [32.7, 0.0], [32.8, 0.0], [32.9, 0.0], [33.0, 0.0], [33.1, 0.0], [33.2, 0.0], [33.3, 0.0], [33.4, 0.0], [33.5, 0.0], [33.6, 0.0], [33.7, 0.0], [33.8, 0.0], [33.9, 0.0], [34.0, 0.0], [34.1, 0.0], [34.2, 0.0], [34.3, 0.0], [34.4, 0.0], [34.5, 0.0], [34.6, 0.0], [34.7, 0.0], [34.8, 0.0], [34.9, 0.0], [35.0, 0.0], [35.1, 0.0], [35.2, 0.0], [35.3, 0.0], [35.4, 0.0], [35.5, 0.0], [35.6, 0.0], [35.7, 0.0], [35.8, 0.0], [35.9, 0.0], [36.0, 0.0], [36.1, 0.0], [36.2, 0.0], [36.3, 0.0], [36.4, 0.0], [36.5, 0.0], [36.6, 0.0], [36.7, 0.0], [36.8, 0.0], [36.9, 0.0], [37.0, 0.0], [37.1, 0.0], [37.2, 0.0], [37.3, 0.0], [37.4, 0.0], [37.5, 0.0], [37.6, 0.0], [37.7, 0.0], [37.8, 0.0], [37.9, 0.0], [38.0, 0.0], [38.1, 0.0], [38.2, 0.0], [38.3, 0.0], [38.4, 0.0], [38.5, 0.0], [38.6, 0.0], [38.7, 0.0], [38.8, 0.0], [38.9, 0.0], [39.0, 0.0], [39.1, 0.0], [39.2, 0.0], [39.3, 0.0], [39.4, 0.0], [39.5, 0.0], [39.6, 0.0], [39.7, 0.0], [39.8, 0.0], [39.9, 0.0], [40.0, 0.0], [40.1, 0.0], [40.2, 0.0], [40.3, 0.0], [40.4, 0.0], [40.5, 0.0], [40.6, 0.0], [40.7, 0.0], [40.8, 0.0], [40.9, 0.0], [41.0, 0.0], [41.1, 0.0], [41.2, 0.0], [41.3, 0.0], [41.4, 0.0], [41.5, 0.0], [41.6, 0.0], [41.7, 0.0], [41.8, 0.0], [41.9, 0.0], [42.0, 0.0], [42.1, 0.0], [42.2, 0.0], [42.3, 0.0], [42.4, 0.0], [42.5, 0.0], [42.6, 0.0], [42.7, 0.0], [42.8, 0.0], [42.9, 0.0], [43.0, 0.0], [43.1, 0.0], [43.2, 0.0], [43.3, 0.0], [43.4, 0.0], [43.5, 0.0], [43.6, 0.0], [43.7, 0.0], [43.8, 0.0], [43.9, 0.0], [44.0, 0.0], [44.1, 0.0], [44.2, 0.0], [44.3, 0.0], [44.4, 0.0], [44.5, 0.0], [44.6, 0.0], [44.7, 0.0], [44.8, 0.0], [44.9, 0.0], [45.0, 0.0], [45.1, 0.0], [45.2, 0.0], [45.3, 0.0], [45.4, 0.0], [45.5, 0.0], [45.6, 0.0], [45.7, 0.0], [45.8, 0.0], [45.9, 0.0], [46.0, 0.0], [46.1, 0.0], [46.2, 0.0], [46.3, 0.0], [46.4, 0.0], [46.5, 0.0], [46.6, 0.0], [46.7, 0.0], [46.8, 0.0], [46.9, 0.0], [47.0, 0.0], [47.1, 0.0], [47.2, 0.0], [47.3, 0.0], [47.4, 0.0], [47.5, 0.0], [47.6, 0.0], [47.7, 0.0], [47.8, 0.0], [47.9, 0.0], [48.0, 0.0], [48.1, 0.0], [48.2, 0.0], [48.3, 0.0], [48.4, 0.0], [48.5, 0.0], [48.6, 0.0], [48.7, 0.0], [48.8, 0.0], [48.9, 0.0], [49.0, 0.0], [49.1, 0.0], [49.2, 0.0], [49.3, 0.0], [49.4, 0.0], [49.5, 0.0], [49.6, 0.0], [49.7, 0.0], [49.8, 0.0], [49.9, 0.0], [50.0, 0.0], [50.1, 0.0], [50.2, 0.0], [50.3, 0.0], [50.4, 0.0], [50.5, 0.0], [50.6, 0.0], [50.7, 0.0], [50.8, 0.0], [50.9, 0.0], [51.0, 0.0], [51.1, 0.0], [51.2, 0.0], [51.3, 0.0], [51.4, 0.0], [51.5, 0.0], [51.6, 0.0], [51.7, 0.0], [51.8, 0.0], [51.9, 0.0], [52.0, 0.0], [52.1, 0.0], [52.2, 0.0], [52.3, 0.0], [52.4, 0.0], [52.5, 0.0], [52.6, 0.0], [52.7, 0.0], [52.8, 0.0], [52.9, 0.0], [53.0, 0.0], [53.1, 0.0], [53.2, 0.0], [53.3, 0.0], [53.4, 0.0], [53.5, 0.0], [53.6, 0.0], [53.7, 0.0], [53.8, 0.0], [53.9, 0.0], [54.0, 0.0], [54.1, 0.0], [54.2, 0.0], [54.3, 0.0], [54.4, 0.0], [54.5, 0.0], [54.6, 0.0], [54.7, 0.0], [54.8, 0.0], [54.9, 0.0], [55.0, 0.0], [55.1, 0.0], [55.2, 0.0], [55.3, 0.0], [55.4, 0.0], [55.5, 0.0], [55.6, 0.0], [55.7, 0.0], [55.8, 0.0], [55.9, 0.0], [56.0, 0.0], [56.1, 0.0], [56.2, 0.0], [56.3, 0.0], [56.4, 0.0], [56.5, 0.0], [56.6, 0.0], [56.7, 0.0], [56.8, 0.0], [56.9, 0.0], [57.0, 0.0], [57.1, 0.0], [57.2, 0.0], [57.3, 0.0], [57.4, 0.0], [57.5, 0.0], [57.6, 0.0], [57.7, 0.0], [57.8, 0.0], [57.9, 0.0], [58.0, 0.0], [58.1, 0.0], [58.2, 0.0], [58.3, 0.0], [58.4, 0.0], [58.5, 0.0], [58.6, 0.0], [58.7, 0.0], [58.8, 0.0], [58.9, 0.0], [59.0, 0.0], [59.1, 0.0], [59.2, 0.0], [59.3, 0.0], [59.4, 0.0], [59.5, 0.0], [59.6, 0.0], [59.7, 0.0], [59.8, 0.0], [59.9, 0.0], [60.0, 0.0], [60.1, 0.0], [60.2, 0.0], [60.3, 0.0], [60.4, 0.0], [60.5, 0.0], [60.6, 0.0], [60.7, 0.0], [60.8, 0.0], [60.9, 0.0], [61.0, 0.0], [61.1, 0.0], [61.2, 0.0], [61.3, 0.0], [61.4, 0.0], [61.5, 0.0], [61.6, 0.0], [61.7, 0.0], [61.8, 0.0], [61.9, 0.0], [62.0, 0.0], [62.1, 0.0], [62.2, 0.0], [62.3, 0.0], [62.4, 0.0], [62.5, 0.0], [62.6, 0.0], [62.7, 0.0], [62.8, 0.0], [62.9, 0.0], [63.0, 0.0], [63.1, 0.0], [63.2, 0.0], [63.3, 0.0], [63.4, 0.0], [63.5, 0.0], [63.6, 0.0], [63.7, 0.0], [63.8, 0.0], [63.9, 0.0], [64.0, 0.0], [64.1, 0.0], [64.2, 0.0], [64.3, 0.0], [64.4, 0.0], [64.5, 0.0], [64.6, 0.0], [64.7, 0.0], [64.8, 0.0], [64.9, 0.0], [65.0, 0.0], [65.1, 0.0], [65.2, 0.0], [65.3, 0.0], [65.4, 0.0], [65.5, 0.0], [65.6, 0.0], [65.7, 0.0], [65.8, 0.0], [65.9, 0.0], [66.0, 0.0], [66.1, 0.0], [66.2, 0.0], [66.3, 0.0], [66.4, 0.0], [66.5, 0.0], [66.6, 0.0], [66.7, 0.0], [66.8, 0.0], [66.9, 0.0], [67.0, 0.0], [67.1, 0.0], [67.2, 0.0], [67.3, 0.0], [67.4, 0.0], [67.5, 0.0], [67.6, 0.0], [67.7, 0.0], [67.8, 0.0], [67.9, 0.0], [68.0, 0.0], [68.1, 0.0], [68.2, 0.0], [68.3, 0.0], [68.4, 0.0], [68.5, 0.0], [68.6, 0.0], [68.7, 0.0], [68.8, 0.0], [68.9, 0.0], [69.0, 0.0], [69.1, 0.0], [69.2, 0.0], [69.3, 0.0], [69.4, 0.0], [69.5, 0.0], [69.6, 0.0], [69.7, 0.0], [69.8, 0.0], [69.9, 0.0], [70.0, 0.0], [70.1, 0.0], [70.2, 0.0], [70.3, 0.0], [70.4, 0.0], [70.5, 0.0], [70.6, 0.0], [70.7, 0.0], [70.8, 0.0], [70.9, 0.0], [71.0, 0.0], [71.1, 0.0], [71.2, 0.0], [71.3, 0.0], [71.4, 0.0], [71.5, 0.0], [71.6, 0.0], [71.7, 0.0], [71.8, 0.0], [71.9, 0.0], [72.0, 0.0], [72.1, 0.0], [72.2, 0.0], [72.3, 0.0], [72.4, 0.0], [72.5, 0.0], [72.6, 0.0], [72.7, 0.0], [72.8, 0.0], [72.9, 0.0], [73.0, 0.0], [73.1, 0.0], [73.2, 0.0], [73.3, 0.0], [73.4, 0.0], [73.5, 0.0], [73.6, 0.0], [73.7, 0.0], [73.8, 0.0], [73.9, 0.0], [74.0, 0.0], [74.1, 0.0], [74.2, 0.0], [74.3, 0.0], [74.4, 0.0], [74.5, 0.0], [74.6, 0.0], [74.7, 0.0], [74.8, 0.0], [74.9, 0.0], [75.0, 0.0], [75.1, 0.0], [75.2, 0.0], [75.3, 0.0], [75.4, 0.0], [75.5, 0.0], [75.6, 0.0], [75.7, 0.0], [75.8, 0.0], [75.9, 0.0], [76.0, 1.0], [76.1, 1.0], [76.2, 1.0], [76.3, 1.0], [76.4, 1.0], [76.5, 1.0], [76.6, 1.0], [76.7, 1.0], [76.8, 1.0], [76.9, 1.0], [77.0, 1.0], [77.1, 1.0], [77.2, 1.0], [77.3, 1.0], [77.4, 1.0], [77.5, 1.0], [77.6, 1.0], [77.7, 1.0], [77.8, 1.0], [77.9, 1.0], [78.0, 1.0], [78.1, 1.0], [78.2, 1.0], [78.3, 1.0], [78.4, 1.0], [78.5, 1.0], [78.6, 1.0], [78.7, 1.0], [78.8, 1.0], [78.9, 1.0], [79.0, 1.0], [79.1, 1.0], [79.2, 1.0], [79.3, 1.0], [79.4, 1.0], [79.5, 1.0], [79.6, 1.0], [79.7, 1.0], [79.8, 1.0], [79.9, 1.0], [80.0, 1.0], [80.1, 1.0], [80.2, 1.0], [80.3, 1.0], [80.4, 1.0], [80.5, 1.0], [80.6, 1.0], [80.7, 1.0], [80.8, 1.0], [80.9, 1.0], [81.0, 1.0], [81.1, 1.0], [81.2, 1.0], [81.3, 1.0], [81.4, 1.0], [81.5, 1.0], [81.6, 1.0], [81.7, 1.0], [81.8, 1.0], [81.9, 1.0], [82.0, 1.0], [82.1, 1.0], [82.2, 1.0], [82.3, 1.0], [82.4, 1.0], [82.5, 1.0], [82.6, 1.0], [82.7, 1.0], [82.8, 1.0], [82.9, 1.0], [83.0, 1.0], [83.1, 1.0], [83.2, 1.0], [83.3, 1.0], [83.4, 1.0], [83.5, 1.0], [83.6, 1.0], [83.7, 1.0], [83.8, 1.0], [83.9, 1.0], [84.0, 1.0], [84.1, 1.0], [84.2, 1.0], [84.3, 1.0], [84.4, 1.0], [84.5, 1.0], [84.6, 1.0], [84.7, 1.0], [84.8, 1.0], [84.9, 1.0], [85.0, 1.0], [85.1, 1.0], [85.2, 1.0], [85.3, 1.0], [85.4, 1.0], [85.5, 1.0], [85.6, 1.0], [85.7, 1.0], [85.8, 1.0], [85.9, 1.0], [86.0, 1.0], [86.1, 1.0], [86.2, 1.0], [86.3, 1.0], [86.4, 1.0], [86.5, 1.0], [86.6, 1.0], [86.7, 1.0], [86.8, 1.0], [86.9, 1.0], [87.0, 1.0], [87.1, 1.0], [87.2, 1.0], [87.3, 1.0], [87.4, 1.0], [87.5, 1.0], [87.6, 1.0], [87.7, 1.0], [87.8, 1.0], [87.9, 1.0], [88.0, 1.0], [88.1, 1.0], [88.2, 1.0], [88.3, 1.0], [88.4, 1.0], [88.5, 1.0], [88.6, 1.0], [88.7, 1.0], [88.8, 1.0], [88.9, 1.0], [89.0, 1.0], [89.1, 1.0], [89.2, 1.0], [89.3, 1.0], [89.4, 1.0], [89.5, 1.0], [89.6, 1.0], [89.7, 1.0], [89.8, 1.0], [89.9, 1.0], [90.0, 1.0], [90.1, 1.0], [90.2, 1.0], [90.3, 1.0], [90.4, 1.0], [90.5, 1.0], [90.6, 1.0], [90.7, 1.0], [90.8, 1.0], [90.9, 1.0], [91.0, 1.0], [91.1, 1.0], [91.2, 1.0], [91.3, 1.0], [91.4, 1.0], [91.5, 1.0], [91.6, 1.0], [91.7, 1.0], [91.8, 1.0], [91.9, 1.0], [92.0, 1.0], [92.1, 1.0], [92.2, 1.0], [92.3, 1.0], [92.4, 1.0], [92.5, 1.0], [92.6, 1.0], [92.7, 1.0], [92.8, 1.0], [92.9, 1.0], [93.0, 1.0], [93.1, 1.0], [93.2, 1.0], [93.3, 1.0], [93.4, 1.0], [93.5, 1.0], [93.6, 1.0], [93.7, 1.0], [93.8, 1.0], [93.9, 1.0], [94.0, 1.0], [94.1, 1.0], [94.2, 1.0], [94.3, 1.0], [94.4, 1.0], [94.5, 1.0], [94.6, 1.0], [94.7, 1.0], [94.8, 1.0], [94.9, 1.0], [95.0, 1.0], [95.1, 1.0], [95.2, 1.0], [95.3, 1.0], [95.4, 1.0], [95.5, 1.0], [95.6, 1.0], [95.7, 1.0], [95.8, 1.0], [95.9, 1.0], [96.0, 1.0], [96.1, 1.0], [96.2, 1.0], [96.3, 1.0], [96.4, 1.0], [96.5, 1.0], [96.6, 1.0], [96.7, 1.0], [96.8, 1.0], [96.9, 1.0], [97.0, 1.0], [97.1, 1.0], [97.2, 1.0], [97.3, 1.0], [97.4, 1.0], [97.5, 1.0], [97.6, 1.0], [97.7, 1.0], [97.8, 1.0], [97.9, 1.0], [98.0, 1.0], [98.1, 1.0], [98.2, 2.0], [98.3, 2.0], [98.4, 2.0], [98.5, 2.0], [98.6, 2.0], [98.7, 2.0], [98.8, 2.0], [98.9, 2.0], [99.0, 3.0], [99.1, 3.0], [99.2, 3.0], [99.3, 3.0], [99.4, 4.0], [99.5, 5.0], [99.6, 7.0], [99.7, 11.0], [99.8, 20.0], [99.9, 60.0]], "isOverall": false, "label": "JDBC Request", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 6479282.0, "series": [{"data": [[0.0, 6479282.0], [65900.0, 1.0], [100.0, 2517.0], [33500.0, 1.0], [33700.0, 1.0], [32900.0, 1.0], [35500.0, 1.0], [37900.0, 1.0], [40900.0, 1.0], [46100.0, 1.0], [47300.0, 1.0], [200.0, 416.0], [55300.0, 1.0], [58500.0, 1.0], [65500.0, 1.0], [300.0, 200.0], [400.0, 86.0], [500.0, 105.0], [600.0, 35.0], [700.0, 28.0], [800.0, 12.0], [900.0, 6.0], [1000.0, 5.0], [1100.0, 6.0], [1200.0, 3.0], [1300.0, 1.0], [1400.0, 3.0], [1500.0, 5.0], [1600.0, 6.0], [1700.0, 5.0], [1800.0, 2.0], [1900.0, 5.0], [2000.0, 3.0], [2300.0, 11.0], [2200.0, 1.0], [2400.0, 1.0], [2500.0, 3.0], [2600.0, 5.0], [2800.0, 2.0], [2700.0, 3.0], [2900.0, 3.0], [3000.0, 1.0], [3100.0, 1.0], [3300.0, 2.0], [3400.0, 1.0], [3600.0, 5.0], [3700.0, 2.0], [3800.0, 4.0], [3900.0, 1.0], [4200.0, 2.0], [4300.0, 2.0], [4100.0, 1.0], [4500.0, 7.0], [4400.0, 1.0], [4800.0, 4.0], [4900.0, 6.0], [5000.0, 2.0], [5100.0, 4.0], [5300.0, 5.0], [5200.0, 5.0], [5500.0, 6.0], [5600.0, 2.0], [5400.0, 6.0], [5700.0, 3.0], [5800.0, 3.0], [6100.0, 2.0], [6000.0, 3.0], [5900.0, 2.0], [6300.0, 3.0], [6200.0, 1.0], [6400.0, 1.0], [6500.0, 1.0], [6600.0, 1.0], [6700.0, 4.0], [7100.0, 1.0], [7200.0, 1.0], [7300.0, 1.0], [7500.0, 2.0], [7700.0, 1.0], [7800.0, 3.0], [8000.0, 1.0], [8100.0, 1.0], [8300.0, 1.0], [8700.0, 1.0], [8400.0, 1.0], [8600.0, 1.0], [9200.0, 1.0], [9400.0, 2.0], [9700.0, 1.0], [10100.0, 2.0], [10400.0, 1.0], [10600.0, 1.0], [10800.0, 1.0], [11000.0, 1.0], [11100.0, 1.0], [13100.0, 2.0], [12900.0, 1.0], [13800.0, 1.0], [13600.0, 1.0], [14000.0, 1.0], [14100.0, 2.0], [14800.0, 1.0], [14500.0, 1.0], [14900.0, 1.0], [15200.0, 1.0], [15100.0, 3.0], [15600.0, 1.0], [15500.0, 1.0], [15900.0, 2.0], [16100.0, 2.0], [16300.0, 1.0], [16200.0, 1.0], [17200.0, 2.0], [18300.0, 1.0], [18200.0, 1.0], [20100.0, 1.0], [20300.0, 1.0], [19800.0, 1.0], [20200.0, 1.0], [19500.0, 1.0], [20700.0, 1.0], [20500.0, 1.0], [21300.0, 1.0], [21500.0, 1.0], [22100.0, 2.0], [21600.0, 1.0], [22500.0, 1.0], [22300.0, 1.0], [21800.0, 1.0], [23300.0, 1.0], [22600.0, 1.0], [24300.0, 1.0], [23800.0, 1.0], [24800.0, 1.0], [25600.0, 2.0], [26400.0, 1.0], [27000.0, 1.0], [28700.0, 1.0], [29400.0, 1.0], [28900.0, 1.0], [30000.0, 2.0], [30100.0, 1.0], [30400.0, 1.0], [30700.0, 1.0], [31500.0, 1.0], [32200.0, 1.0], [34400.0, 1.0], [34200.0, 2.0], [35400.0, 1.0], [35200.0, 1.0], [38200.0, 3.0], [41800.0, 1.0], [42400.0, 1.0], [49200.0, 1.0], [52200.0, 1.0]], "isOverall": false, "label": "JDBC Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 65900.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 202.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 6482503.0, "series": [{"data": [[0.0, 6482503.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 202.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 260.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 18.5573608913535, "minX": 1.76521422E12, "maxY": 99.28098102794425, "series": [{"data": [[1.76521446E12, 83.3897211649247], [1.76521428E12, 30.72093053195259], [1.76521458E12, 44.096978401487455], [1.7652144E12, 66.63156101520194], [1.76521422E12, 18.5573608913535], [1.76521452E12, 99.28098102794425], [1.76521434E12, 49.984273393951725]], "isOverall": false, "label": "jp@gc - Stepping Thread Group", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76521458E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 0.21579532814238028, "minX": 2.0, "maxY": 7.272741604918805, "series": [{"data": [[2.0, 1.2526934378060723], [3.0, 0.5062512810002069], [4.0, 0.502123142250531], [5.0, 0.2831537755447114], [6.0, 2.235294117647059], [7.0, 0.8011394465545328], [8.0, 0.4850206611570251], [9.0, 0.45364238410596047], [10.0, 0.5320165657852868], [11.0, 0.3803131991051449], [12.0, 0.6227027027027021], [13.0, 0.6521739130434794], [14.0, 0.5141509433962262], [15.0, 0.5472102487538306], [16.0, 1.3635514018691597], [17.0, 1.1422087745839646], [18.0, 0.9677871148459384], [19.0, 2.660098522167487], [20.0, 0.9762352149582703], [21.0, 0.8788324471094022], [22.0, 0.6625869262865092], [23.0, 0.8696660482374773], [24.0, 1.4183510638297885], [25.0, 0.9178167461051415], [26.0, 0.7158018867924528], [27.0, 1.4641895530425388], [28.0, 1.5623215984776433], [29.0, 3.2576271186440677], [30.0, 1.2055053980680597], [31.0, 0.27617187499999973], [32.0, 0.21579532814238028], [33.0, 0.23134328358208953], [34.0, 0.5571868769258647], [35.0, 0.3578953330312617], [36.0, 0.794487606363298], [37.0, 0.4655038759689936], [38.0, 0.4721010541621239], [39.0, 1.2776776916843189], [40.0, 1.790264456538839], [41.0, 1.1752837326607755], [42.0, 0.2931182590436199], [43.0, 0.2890717969059891], [44.0, 0.27346149471049935], [45.0, 0.28130946870339063], [46.0, 0.3280430582390277], [47.0, 0.2918055395931484], [48.0, 3.361491072360882], [49.0, 1.398001756697415], [50.0, 0.4893654376724393], [51.0, 0.26294820717131373], [52.0, 0.2896839180270932], [53.0, 0.3464951197870449], [54.0, 0.29587455665484463], [55.0, 0.27784750147273596], [56.0, 0.29619475819717045], [57.0, 0.2940973022826847], [58.0, 0.2740939044481059], [59.0, 1.901545710919928], [60.0, 1.3449802104449726], [61.0, 0.27856646480690817], [62.0, 0.31399654406319377], [63.0, 0.27216094771241733], [64.0, 0.25762162162162144], [65.0, 0.27261506390915696], [66.0, 0.2551592642440555], [67.0, 0.5639855485833787], [68.0, 0.2731603359659025], [69.0, 0.29441062534587636], [70.0, 0.2842123707727322], [71.0, 0.2895451860602471], [72.0, 0.283701819604773], [73.0, 0.30452488687782886], [74.0, 0.304227156276687], [75.0, 0.28303488308417124], [76.0, 0.2708828657473452], [77.0, 0.2670688788335837], [78.0, 0.3063348864875584], [79.0, 0.29837461300309476], [80.0, 0.8593590813609591], [81.0, 0.38215488215488275], [82.0, 0.2908751509827597], [83.0, 0.30134271099744353], [84.0, 0.2952889253823244], [85.0, 0.2737152706769152], [86.0, 0.4177840508115753], [87.0, 0.40528850879779815], [88.0, 0.2627150197334138], [89.0, 0.29113305308436654], [90.0, 0.293580636674561], [91.0, 0.2922166590805642], [92.0, 1.354474010754169], [93.0, 0.2681626081706572], [94.0, 0.2672660804268347], [95.0, 0.3736877266653954], [96.0, 0.2710688304420812], [97.0, 0.2848981351730093], [98.0, 7.272741604918805], [99.0, 0.5966183574879216], [100.0, 0.33425050890460567]], "isOverall": false, "label": "JDBC Request", "isController": false}, {"data": [[57.65576275669825, 0.9413518351556157]], "isOverall": false, "label": "JDBC Request-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 0.0, "minX": 1.76521422E12, "maxY": 527719.7166666667, "series": [{"data": [[1.76521446E12, 514322.55], [1.76521428E12, 521723.8], [1.76521458E12, 292104.2166666667], [1.7652144E12, 527719.7166666667], [1.76521422E12, 452909.48333333334], [1.76521452E12, 522002.8], [1.76521434E12, 518749.35]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.76521446E12, 0.0], [1.76521428E12, 0.0], [1.76521458E12, 0.0], [1.7652144E12, 0.0], [1.76521422E12, 0.0], [1.76521452E12, 0.0], [1.76521434E12, 0.0]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76521458E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 0.2923565416379594, "minX": 1.76521422E12, "maxY": 1.4776366466772535, "series": [{"data": [[1.76521446E12, 0.8219793201756054], [1.76521428E12, 1.2928436463891078], [1.76521458E12, 0.43006528548914996], [1.7652144E12, 1.0710324037858054], [1.76521422E12, 0.9844250335672357], [1.76521452E12, 0.2923565416379594], [1.76521434E12, 1.4776366466772535]], "isOverall": false, "label": "JDBC Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76521458E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 0.28444722901869485, "minX": 1.76521422E12, "maxY": 1.4695243473558142, "series": [{"data": [[1.76521446E12, 0.81324167749074], [1.76521428E12, 1.2821324872151179], [1.76521458E12, 0.4223392758280906], [1.7652144E12, 1.0634006694778289], [1.76521422E12, 0.9739983732584402], [1.76521452E12, 0.28444722901869485], [1.76521434E12, 1.4695243473558142]], "isOverall": false, "label": "JDBC Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76521458E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0015105339401411187, "minX": 1.76521422E12, "maxY": 0.7747230912192811, "series": [{"data": [[1.76521446E12, 0.34360895382349776], [1.76521428E12, 0.22429757533264677], [1.76521458E12, 0.0015105339401411187], [1.7652144E12, 0.4723686181518819], [1.76521422E12, 0.2453493558628218], [1.76521452E12, 0.004527242638034559], [1.76521434E12, 0.7747230912192811]], "isOverall": false, "label": "JDBC Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76521458E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.76521422E12, "maxY": 65916.0, "series": [{"data": [[1.76521446E12, 38229.0], [1.76521428E12, 34493.0], [1.76521458E12, 2872.0], [1.7652144E12, 46162.0], [1.76521422E12, 37996.0], [1.76521452E12, 2200.0], [1.76521434E12, 65916.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.76521446E12, 0.0], [1.76521428E12, 0.0], [1.76521458E12, 0.0], [1.7652144E12, 0.0], [1.76521422E12, 0.0], [1.76521452E12, 0.0], [1.76521434E12, 0.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.76521446E12, 1.0], [1.76521428E12, 1.0], [1.76521458E12, 1.0], [1.7652144E12, 1.0], [1.76521422E12, 1.0], [1.76521452E12, 1.0], [1.76521434E12, 1.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.76521446E12, 1.9900000000016007], [1.76521428E12, 3.0], [1.76521458E12, 1.0], [1.7652144E12, 1.0], [1.76521422E12, 3.0], [1.76521452E12, 1.0], [1.76521434E12, 2.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.76521446E12, 0.0], [1.76521428E12, 0.0], [1.76521458E12, 0.0], [1.7652144E12, 0.0], [1.76521422E12, 0.0], [1.76521452E12, 0.0], [1.76521434E12, 0.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.76521446E12, 1.0], [1.76521428E12, 1.0], [1.76521458E12, 1.0], [1.7652144E12, 1.0], [1.76521422E12, 1.0], [1.76521452E12, 1.0], [1.76521434E12, 1.0]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76521458E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 0.0, "minX": 1278.0, "maxY": 2.0, "series": [{"data": [[17059.0, 0.0], [17299.0, 0.0], [17291.0, 1.0], [17363.0, 0.0], [17379.0, 0.0], [17067.0, 0.0], [17019.0, 0.0], [16939.0, 0.0], [17011.0, 0.0], [17051.0, 0.0], [17027.0, 0.0], [16915.0, 0.0], [17147.0, 0.0], [17139.0, 0.0], [17123.0, 0.0], [17075.0, 0.0], [17115.0, 0.0], [17107.0, 0.0], [17099.0, 0.0], [17307.0, 0.0], [17355.0, 0.0], [17227.0, 0.0], [16619.0, 0.0], [17171.0, 0.0], [16659.0, 0.0], [16403.0, 0.0], [17779.0, 0.0], [17539.0, 0.0], [17419.0, 0.0], [17483.0, 0.0], [17619.0, 0.0], [17579.0, 0.0], [17931.0, 0.0], [17659.0, 0.0], [17675.0, 0.0], [17875.0, 0.0], [17699.0, 0.0], [17755.0, 0.0], [17691.0, 0.0], [15309.0, 0.0], [15197.0, 0.0], [15609.0, 0.0], [15729.0, 0.0], [15845.0, 0.0], [15637.0, 0.0], [15701.0, 0.0], [15769.0, 0.0], [15477.0, 0.0], [15785.0, 0.0], [16077.0, 0.0], [16041.0, 0.0], [16013.0, 0.0], [16009.0, 0.0], [16029.0, 0.0], [16185.0, 0.0], [16245.0, 0.0], [16201.0, 0.0], [16229.0, 0.0], [16133.0, 0.0], [16373.0, 0.0], [16309.0, 0.0], [15881.0, 0.0], [15877.0, 0.0], [15889.0, 0.0], [16261.0, 0.0], [15997.0, 0.0], [15969.0, 0.0], [15945.0, 0.0], [15973.0, 0.0], [17346.0, 0.0], [17258.0, 0.0], [17362.0, 0.0], [17370.0, 0.0], [17010.0, 0.0], [17138.0, 0.0], [17034.0, 0.0], [16906.0, 0.0], [17002.0, 0.0], [17162.0, 0.0], [16434.0, 0.0], [16402.0, 0.0], [17154.0, 0.0], [16482.0, 0.0], [17194.0, 0.0], [17170.0, 0.0], [17178.0, 0.0], [17210.0, 0.0], [17202.0, 0.0], [17266.0, 0.0], [17514.0, 0.0], [17562.0, 0.0], [17746.0, 0.0], [17834.0, 0.0], [17674.0, 0.0], [17586.0, 0.0], [17594.0, 0.0], [17626.0, 0.0], [17434.0, 0.0], [17858.0, 0.0], [17385.0, 0.0], [17009.0, 0.0], [16913.0, 0.0], [16937.0, 0.0], [17001.0, 0.0], [16969.0, 0.0], [17393.0, 0.0], [17377.0, 0.0], [17025.0, 0.0], [17089.0, 0.0], [17049.0, 0.0], [17193.0, 0.0], [16489.0, 0.0], [16673.0, 0.0], [16681.0, 0.0], [17169.0, 0.0], [17209.0, 0.0], [17217.0, 0.0], [17265.0, 0.0], [17249.0, 0.0], [17297.0, 0.0], [17513.0, 0.0], [17449.0, 0.0], [17497.0, 0.0], [17873.0, 0.0], [17521.0, 0.0], [17553.0, 0.0], [17713.0, 0.0], [17753.0, 0.0], [18057.0, 0.0], [17633.0, 0.0], [1278.0, 1.0], [5368.0, 0.0], [15224.0, 0.0], [15028.0, 0.0], [15480.0, 0.0], [15864.0, 0.0], [15536.0, 0.0], [15736.0, 0.0], [15880.0, 0.0], [16304.0, 0.0], [15936.0, 0.0], [16364.0, 0.0], [16044.0, 0.0], [16040.0, 0.0], [16000.0, 0.0], [16064.0, 0.0], [16164.0, 0.0], [16168.0, 0.0], [16156.0, 0.0], [15872.0, 0.0], [15888.0, 0.0], [15900.0, 0.0], [15904.0, 0.0], [15908.0, 0.0], [15928.0, 0.0], [15976.0, 0.0], [15944.0, 0.0], [15988.0, 0.0], [16288.0, 0.0], [16300.0, 0.0], [17400.0, 0.0], [17368.0, 0.0], [17008.0, 0.0], [16960.0, 0.0], [16920.0, 0.0], [16984.0, 0.0], [16408.0, 0.0], [16416.0, 0.0], [17136.0, 0.0], [17144.0, 0.0], [17056.0, 0.0], [17320.0, 0.0], [17304.0, 0.0], [17160.0, 0.0], [16560.0, 0.0], [17200.0, 0.0], [17216.0, 0.0], [16512.0, 0.0], [17616.0, 0.0], [17704.0, 0.0], [17752.0, 0.0], [17648.0, 0.0], [17544.0, 0.0], [17287.0, 0.0], [17015.0, 0.0], [16991.0, 0.0], [17071.0, 0.0], [17391.0, 0.0], [16951.0, 0.0], [16511.0, 0.0], [16391.0, 0.0], [16807.0, 0.0], [17143.0, 0.0], [17127.0, 0.0], [17271.0, 0.0], [17263.0, 0.0], [17255.0, 0.0], [17295.0, 0.0], [17351.0, 0.0], [17239.0, 0.0], [17207.0, 0.0], [17183.0, 0.0], [17191.0, 0.0], [17167.0, 0.0], [17159.0, 0.0], [17199.0, 0.0], [17631.0, 0.0], [17439.0, 0.0], [17663.0, 0.0], [17455.0, 0.0], [17703.0, 0.0], [17975.0, 0.0], [17415.0, 0.0], [17599.0, 0.0], [17543.0, 0.0], [17735.0, 0.0], [18471.0, 1.0], [9743.0, 0.0], [14867.0, 0.0], [15079.0, 0.0], [15815.0, 0.0], [15799.0, 0.0], [15759.0, 0.0], [15807.0, 0.0], [15811.0, 0.0], [15627.0, 0.0], [15711.0, 0.0], [15751.0, 0.0], [15559.0, 0.0], [15427.0, 0.0], [15827.0, 0.0], [15511.0, 0.0], [15651.0, 0.0], [15687.0, 0.0], [15923.0, 0.0], [16307.0, 0.0], [16031.0, 0.0], [16035.0, 0.0], [16367.0, 0.0], [16355.0, 0.0], [16195.0, 0.0], [16231.0, 0.0], [16311.0, 0.0], [15911.0, 0.0], [16047.0, 0.0], [16099.0, 0.0], [15999.0, 0.0], [15979.0, 0.0], [15951.0, 0.0], [15963.0, 0.0], [17294.0, 0.0], [17366.0, 0.0], [17302.0, 0.0], [17406.0, 0.0], [17062.0, 0.0], [17126.0, 0.0], [16606.0, 0.0], [16542.0, 0.0], [16438.0, 0.0], [16638.0, 0.0], [17182.0, 0.0], [17190.0, 0.0], [17238.0, 0.0], [17230.0, 0.0], [17790.0, 0.0], [17822.0, 0.0], [17662.0, 0.0], [17734.0, 0.0], [17758.0, 0.0], [17542.0, 0.0], [17293.0, 0.0], [17325.0, 0.0], [17405.0, 0.0], [16925.0, 0.0], [16933.0, 0.0], [16989.0, 0.0], [17117.0, 0.0], [17085.0, 0.0], [17077.0, 0.0], [17029.0, 0.0], [17221.0, 0.0], [17157.0, 0.0], [16477.0, 0.0], [17261.0, 0.0], [17285.0, 0.0], [17269.0, 0.0], [17717.0, 0.0], [17421.0, 0.0], [17557.0, 0.0], [18013.0, 0.0], [17493.0, 2.0], [17669.0, 0.0], [7187.0, 0.0], [14846.0, 0.0], [15318.0, 0.0], [15814.0, 0.0], [15570.0, 0.0], [15834.0, 0.0], [15810.0, 0.0], [15614.0, 0.0], [15686.0, 0.0], [15678.0, 0.0], [15726.0, 0.0], [15758.0, 0.0], [16142.0, 0.0], [16274.0, 0.0], [16370.0, 0.0], [16266.0, 0.0], [16098.0, 0.0], [16030.0, 0.0], [16062.0, 0.0], [16250.0, 0.0], [16254.0, 0.0], [16190.0, 0.0], [16210.0, 0.0], [16378.0, 0.0], [15910.0, 0.0], [15930.0, 0.0], [15882.0, 0.0], [16374.0, 0.0], [17364.0, 0.0], [17380.0, 0.0], [16900.0, 0.0], [16940.0, 0.0], [17060.0, 0.0], [17068.0, 0.0], [17188.0, 0.0], [17212.0, 0.0], [17220.0, 0.0], [17180.0, 0.0], [16804.0, 0.0], [16732.0, 0.0], [16404.0, 0.0], [17228.0, 0.0], [17076.0, 0.0], [17132.0, 0.0], [17124.0, 0.0], [17100.0, 0.0], [17276.0, 0.0], [17452.0, 0.0], [17476.0, 0.0], [17532.0, 0.0], [17420.0, 0.0], [17468.0, 0.0], [17884.0, 0.0], [17932.0, 0.0], [17660.0, 0.0], [17796.0, 0.0], [17676.0, 0.0], [17612.0, 0.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 18471.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 0.0, "minX": 1278.0, "maxY": 2.0, "series": [{"data": [[17059.0, 0.0], [17299.0, 0.0], [17291.0, 1.0], [17363.0, 0.0], [17379.0, 0.0], [17067.0, 0.0], [17019.0, 0.0], [16939.0, 0.0], [17011.0, 0.0], [17051.0, 0.0], [17027.0, 0.0], [16915.0, 0.0], [17147.0, 0.0], [17139.0, 0.0], [17123.0, 0.0], [17075.0, 0.0], [17115.0, 0.0], [17107.0, 0.0], [17099.0, 0.0], [17307.0, 0.0], [17355.0, 0.0], [17227.0, 0.0], [16619.0, 0.0], [17171.0, 0.0], [16659.0, 0.0], [16403.0, 0.0], [17779.0, 0.0], [17539.0, 0.0], [17419.0, 0.0], [17483.0, 0.0], [17619.0, 0.0], [17579.0, 0.0], [17931.0, 0.0], [17659.0, 0.0], [17675.0, 0.0], [17875.0, 0.0], [17699.0, 0.0], [17755.0, 0.0], [17691.0, 0.0], [15309.0, 0.0], [15197.0, 0.0], [15609.0, 0.0], [15729.0, 0.0], [15845.0, 0.0], [15637.0, 0.0], [15701.0, 0.0], [15769.0, 0.0], [15477.0, 0.0], [15785.0, 0.0], [16077.0, 0.0], [16041.0, 0.0], [16013.0, 0.0], [16009.0, 0.0], [16029.0, 0.0], [16185.0, 0.0], [16245.0, 0.0], [16201.0, 0.0], [16229.0, 0.0], [16133.0, 0.0], [16373.0, 0.0], [16309.0, 0.0], [15881.0, 0.0], [15877.0, 0.0], [15889.0, 0.0], [16261.0, 0.0], [15997.0, 0.0], [15969.0, 0.0], [15945.0, 0.0], [15973.0, 0.0], [17346.0, 0.0], [17258.0, 0.0], [17362.0, 0.0], [17370.0, 0.0], [17010.0, 0.0], [17138.0, 0.0], [17034.0, 0.0], [16906.0, 0.0], [17002.0, 0.0], [17162.0, 0.0], [16434.0, 0.0], [16402.0, 0.0], [17154.0, 0.0], [16482.0, 0.0], [17194.0, 0.0], [17170.0, 0.0], [17178.0, 0.0], [17210.0, 0.0], [17202.0, 0.0], [17266.0, 0.0], [17514.0, 0.0], [17562.0, 0.0], [17746.0, 0.0], [17834.0, 0.0], [17674.0, 0.0], [17586.0, 0.0], [17594.0, 0.0], [17626.0, 0.0], [17434.0, 0.0], [17858.0, 0.0], [17385.0, 0.0], [17009.0, 0.0], [16913.0, 0.0], [16937.0, 0.0], [17001.0, 0.0], [16969.0, 0.0], [17393.0, 0.0], [17377.0, 0.0], [17025.0, 0.0], [17089.0, 0.0], [17049.0, 0.0], [17193.0, 0.0], [16489.0, 0.0], [16673.0, 0.0], [16681.0, 0.0], [17169.0, 0.0], [17209.0, 0.0], [17217.0, 0.0], [17265.0, 0.0], [17249.0, 0.0], [17297.0, 0.0], [17513.0, 0.0], [17449.0, 0.0], [17497.0, 0.0], [17873.0, 0.0], [17521.0, 0.0], [17553.0, 0.0], [17713.0, 0.0], [17753.0, 0.0], [18057.0, 0.0], [17633.0, 0.0], [1278.0, 0.0], [5368.0, 0.0], [15224.0, 0.0], [15028.0, 0.0], [15480.0, 0.0], [15864.0, 0.0], [15536.0, 0.0], [15736.0, 0.0], [15880.0, 0.0], [16304.0, 0.0], [15936.0, 0.0], [16364.0, 0.0], [16044.0, 0.0], [16040.0, 0.0], [16000.0, 0.0], [16064.0, 0.0], [16164.0, 0.0], [16168.0, 0.0], [16156.0, 0.0], [15872.0, 0.0], [15888.0, 0.0], [15900.0, 0.0], [15904.0, 0.0], [15908.0, 0.0], [15928.0, 0.0], [15976.0, 0.0], [15944.0, 0.0], [15988.0, 0.0], [16288.0, 0.0], [16300.0, 0.0], [17400.0, 0.0], [17368.0, 0.0], [17008.0, 0.0], [16960.0, 0.0], [16920.0, 0.0], [16984.0, 0.0], [16408.0, 0.0], [16416.0, 0.0], [17136.0, 0.0], [17144.0, 0.0], [17056.0, 0.0], [17320.0, 0.0], [17304.0, 0.0], [17160.0, 0.0], [16560.0, 0.0], [17200.0, 0.0], [17216.0, 0.0], [16512.0, 0.0], [17616.0, 0.0], [17704.0, 0.0], [17752.0, 0.0], [17648.0, 0.0], [17544.0, 0.0], [17287.0, 0.0], [17015.0, 0.0], [16991.0, 0.0], [17071.0, 0.0], [17391.0, 0.0], [16951.0, 0.0], [16511.0, 0.0], [16391.0, 0.0], [16807.0, 0.0], [17143.0, 0.0], [17127.0, 0.0], [17271.0, 0.0], [17263.0, 0.0], [17255.0, 0.0], [17295.0, 0.0], [17351.0, 0.0], [17239.0, 0.0], [17207.0, 0.0], [17183.0, 0.0], [17191.0, 0.0], [17167.0, 0.0], [17159.0, 0.0], [17199.0, 0.0], [17631.0, 0.0], [17439.0, 0.0], [17663.0, 0.0], [17455.0, 0.0], [17703.0, 0.0], [17975.0, 0.0], [17415.0, 0.0], [17599.0, 0.0], [17543.0, 0.0], [17735.0, 0.0], [18471.0, 1.0], [9743.0, 0.0], [14867.0, 0.0], [15079.0, 0.0], [15815.0, 0.0], [15799.0, 0.0], [15759.0, 0.0], [15807.0, 0.0], [15811.0, 0.0], [15627.0, 0.0], [15711.0, 0.0], [15751.0, 0.0], [15559.0, 0.0], [15427.0, 0.0], [15827.0, 0.0], [15511.0, 0.0], [15651.0, 0.0], [15687.0, 0.0], [15923.0, 0.0], [16307.0, 0.0], [16031.0, 0.0], [16035.0, 0.0], [16367.0, 0.0], [16355.0, 0.0], [16195.0, 0.0], [16231.0, 0.0], [16311.0, 0.0], [15911.0, 0.0], [16047.0, 0.0], [16099.0, 0.0], [15999.0, 0.0], [15979.0, 0.0], [15951.0, 0.0], [15963.0, 0.0], [17294.0, 0.0], [17366.0, 0.0], [17302.0, 0.0], [17406.0, 0.0], [17062.0, 0.0], [17126.0, 0.0], [16606.0, 0.0], [16542.0, 0.0], [16438.0, 0.0], [16638.0, 0.0], [17182.0, 0.0], [17190.0, 0.0], [17238.0, 0.0], [17230.0, 0.0], [17790.0, 0.0], [17822.0, 0.0], [17662.0, 0.0], [17734.0, 0.0], [17758.0, 0.0], [17542.0, 0.0], [17293.0, 0.0], [17325.0, 0.0], [17405.0, 0.0], [16925.0, 0.0], [16933.0, 0.0], [16989.0, 0.0], [17117.0, 0.0], [17085.0, 0.0], [17077.0, 0.0], [17029.0, 0.0], [17221.0, 0.0], [17157.0, 0.0], [16477.0, 0.0], [17261.0, 0.0], [17285.0, 0.0], [17269.0, 0.0], [17717.0, 0.0], [17421.0, 0.0], [17557.0, 0.0], [18013.0, 0.0], [17493.0, 2.0], [17669.0, 0.0], [7187.0, 0.0], [14846.0, 0.0], [15318.0, 0.0], [15814.0, 0.0], [15570.0, 0.0], [15834.0, 0.0], [15810.0, 0.0], [15614.0, 0.0], [15686.0, 0.0], [15678.0, 0.0], [15726.0, 0.0], [15758.0, 0.0], [16142.0, 0.0], [16274.0, 0.0], [16370.0, 0.0], [16266.0, 0.0], [16098.0, 0.0], [16030.0, 0.0], [16062.0, 0.0], [16250.0, 0.0], [16254.0, 0.0], [16190.0, 0.0], [16210.0, 0.0], [16378.0, 0.0], [15910.0, 0.0], [15930.0, 0.0], [15882.0, 0.0], [16374.0, 0.0], [17364.0, 0.0], [17380.0, 0.0], [16900.0, 0.0], [16940.0, 0.0], [17060.0, 0.0], [17068.0, 0.0], [17188.0, 0.0], [17212.0, 0.0], [17220.0, 0.0], [17180.0, 0.0], [16804.0, 0.0], [16732.0, 0.0], [16404.0, 0.0], [17228.0, 0.0], [17076.0, 0.0], [17132.0, 0.0], [17124.0, 0.0], [17100.0, 0.0], [17276.0, 0.0], [17452.0, 0.0], [17476.0, 0.0], [17532.0, 0.0], [17420.0, 0.0], [17468.0, 0.0], [17884.0, 0.0], [17932.0, 0.0], [17660.0, 0.0], [17796.0, 0.0], [17676.0, 0.0], [17612.0, 0.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 18471.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 9422.65, "minX": 1.76521422E12, "maxY": 17023.233333333334, "series": [{"data": [[1.76521446E12, 16590.816666666666], [1.76521428E12, 16830.366666666665], [1.76521458E12, 9422.65], [1.7652144E12, 17023.233333333334], [1.76521422E12, 14610.066666666668], [1.76521452E12, 16838.766666666666], [1.76521434E12, 16733.516666666666]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76521458E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 9422.716666666667, "minX": 1.76521422E12, "maxY": 17023.216666666667, "series": [{"data": [[1.76521446E12, 16591.05], [1.76521428E12, 16829.8], [1.76521458E12, 9422.716666666667], [1.7652144E12, 17023.216666666667], [1.76521422E12, 14609.983333333334], [1.76521452E12, 16838.8], [1.76521434E12, 16733.85]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76521458E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 9422.716666666667, "minX": 1.76521422E12, "maxY": 17023.216666666667, "series": [{"data": [[1.76521446E12, 16591.05], [1.76521428E12, 16829.8], [1.76521458E12, 9422.716666666667], [1.7652144E12, 17023.216666666667], [1.76521422E12, 14609.983333333334], [1.76521452E12, 16838.8], [1.76521434E12, 16733.85]], "isOverall": false, "label": "JDBC Request-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76521458E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 9422.716666666667, "minX": 1.76521422E12, "maxY": 17023.216666666667, "series": [{"data": [[1.76521446E12, 16591.05], [1.76521428E12, 16829.8], [1.76521458E12, 9422.716666666667], [1.7652144E12, 17023.216666666667], [1.76521422E12, 14609.983333333334], [1.76521452E12, 16838.8], [1.76521434E12, 16733.85]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76521458E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

