# CSS 经典布局方案

### 1. 圣杯布局
<details class="lake-collapse" style="padding: 4px 14px;background: rgb(239, 240, 243);border-radius: 6px;"><summary id="u50de415b"><span class="ne-text" style="font-size: 16px">圣杯布局</span></summary><h5 id="dlUJo"><span class="ne-text">实现步骤：</span></h5><ol class="ne-ol"><li id="u5d18f70d" data-lake-index-type="0"><span class="ne-text" style="font-size: 16px"> 首先创建一个容器，增加子元素：中间内容在前面，两侧元素放后面；并设置左右两侧固定宽度，中间部分宽度为容器宽度。</span></li><li id="uca73de6a" data-lake-index-type="0"><span class="ne-text" style="font-size: 16px">给容器的子元素都设置浮动，相对定位（用于微调左右侧元素为位置），父容器设置清除浮动。</span></li><li id="u484e8bd8" data-lake-index-type="0"><span class="ne-text" style="font-size: 16px">容器设置左右的padding值，用于预留左右侧元素的空间。</span></li><li id="u80289392" data-lake-index-type="0"><span class="ne-text" style="font-size: 16px">左侧设置margin-left:-100%，left: -200px;右侧设置margin-right：-200px。right: -200px;抵消容器padding的效果。</span></li></ol><h5 id="ggNPq"><span class="ne-text">代码示例：</span></h5><pre data-language="markdown" id="GwqJb" class="ne-codeblock language-markdown"><code style="background: #333;color: #fff;overflow: scroll;width: 100%; border-radius: 4px;">&lt;html&gt;
&lt;style&gt;
      body {
        margin: 0;
      }
      /* 整体容器 */
      #container {
        padding: 0 200px;
        min-width: 200px;
        overflow: hidden;
      }
      /* 清除浮动 */
      #container::after {
        content: &quot;&quot;;
        display: block;
        clear: both;
      }
      /* 三栏通用样式 */
      .column {
        float: left;
        position: relative;
        padding-bottom: 10000px;  /* 新增：制造超大高度 */
        margin-bottom: -10000px;  /* 新增：抵消padding效果 */
      }
      /* 中间栏 */
      #center {
        width: 100%;
        background-color: lightcoral;
      }
      /* 左栏 */
      #left {
        width: 200px;
        background-color: lightblue;
        margin-left: -100%;
        left: -200px;
      }
      /* 右栏 */
      #right {
        width: 200px;
        background-color: lightgreen;
        margin-left: -200px;
        right: -200px;
      }
    &lt;/style&gt;
    &lt;div id=&quot;container&quot;&gt;
      &lt;div id=&quot;center&quot; class=&quot;column&quot;&gt;
        中间栏内容。这里是主要的内容区域，宽度会根据浏览器窗口大小自适应变化。
      &lt;/div&gt;
      &lt;div id=&quot;left&quot; class=&quot;column&quot;&gt;左栏内容&lt;/div&gt;
      &lt;div id=&quot;right&quot; class=&quot;column&quot;&gt;右栏内容&lt;/div&gt;
    &lt;/div&gt;
    &lt;/html&gt;</code></pre></details>

### 2. 双飞翼布局

<details class="lake-collapse" style="padding: 4px 14px;background: rgb(239, 240, 243);border-radius: 6px;"><summary id="uac2b4fb9"><span class="ne-text">双飞翼布局</span></summary><h5 id="jLiK2"><span class="ne-text">实现步骤：</span></h5><ol class="ne-ol"><li id="uf0928344" data-lake-index-type="0"><span class="ne-text">首先创建一个容器，增加子元素：中间内容在前面（增加一个子元素用于包裹中间内容），两侧元素放后面；并设置左右两侧固定宽度，中间部分宽度为容器宽度。</span></li><li id="u0d98a15e" data-lake-index-type="0"><span class="ne-text">给容器的子元素都设置浮动，父容器设置清除浮动。</span></li><li id="u4cdfe0c8" data-lake-index-type="0"><span class="ne-text">设置中间内容的子元素左右的padding值，用于预留左右侧元素的空间。</span></li><li id="u1a38c4fb" data-lake-index-type="0"><span class="ne-text">左侧设置margin-left:-100%，右侧设置margin-right：-200px。抵消容器padding的效果。</span></li></ol><h5 id="zTpxq"><span class="ne-text">代码示例：</span></h5><pre data-language="markdown" id="y3f0h" class="ne-codeblock language-markdown"><code style="background: #333;color: #fff;overflow: scroll;width: 100%; border-radius: 4px;">&lt;html&gt;
&lt;style&gt;
      body {
        margin: 0;
      }
      /* 整体容器 */
      #container {
        min-width: 200px;
        overflow: hidden;
      }
      /* 清除浮动 */
      #container::after {
        content: &quot;&quot;;
        display: block;
        clear: both;
      }
      /* 三栏通用样式 */
      .column {
        float: left;
        padding-bottom: 10000px;  /* 新增：制造超大高度 */
        margin-bottom: -10000px;  /* 新增：抵消padding效果 */
      }
      /* 中间栏 */
      #center {
        width: 100%;
        background-color: lightcoral;
      }
      .center-son {
        padding: 0 200px;
      }
      /* 左栏 */
      #left {
        width: 200px;
        background-color: lightblue;
        margin-left: -100%;
      }
      /* 右栏 */
      #right {
        width: 200px;
        background-color: lightgreen;
        margin-left: -200px;
      }
    &lt;/style&gt;
    &lt;div id=&quot;container&quot;&gt;
      &lt;div id=&quot;center&quot; class=&quot;column&quot;&gt;
        &lt;div class=&quot;center-son&quot;&gt;中间栏内容。这里是主要的内容区域，宽度会根据浏览器窗口大小自适应变化。&lt;/div&gt;
      &lt;/div&gt;
      &lt;div id=&quot;left&quot; class=&quot;column&quot;&gt;左栏内容&lt;/div&gt;
      &lt;div id=&quot;right&quot; class=&quot;column&quot;&gt;右栏内容&lt;/div&gt;
    &lt;/div&gt;
  &lt;/html&gt;</code></pre></details>



