# React中实现条件渲染

## 一、渲染方式

#### 1.1 if语句

如果满足条件就显示组件，反之就不显示任何内容。多个条件时也可以使用if语句，将满足条件的组件返回。

```javascript
function myComponent(props) {
  const { type } = props;
  if (type === 'type1') return <component1 />;
  if (type === 'type2') return <component2 />;
  return (
    <div>默认内容</div>
  );
}
```

不需要使用 `else` 或者 `if-eles` 语句，这样就减少了需要编写的代码，并且可读性更强。

#### 1.2 三元运算符

遇到条件简单，不需要多个判断来展示多个组件时，就可以使用三元表达式。语法更改简洁，一目了然。尽量不要写太多的嵌套三元运算符，减少了代码可读性。

```javascript
function myComponent(props) {
  const { type } = props;
  return (
    <div>
      {type === 'type1' ？ <component1 /> ：
       type === 'type2' ？ <component2 /> : null }
    </div>
  );
}
```

#### 1.3 &&运算符

在许多情况下，我们可能想要使用三元表达式，但是如果不满足条件，就不显示任何内容。那代码会是这样的：

```javascript
type ? <Component1 /> : null;
// 可以使用 && 运算符来简化：
type && <Component1 />
```

上面表达式当type为真时才会返回后面的组件，是不是看着更加清爽了起来。

#### 1.4 switch

当我们遇到一个选项卡菜单是，可能要判断多个条件来展示对应的菜单。使用if语句将会嵌套很多条件，这个时候使用switch语句，就可以更加直观的查看代码结构与逻辑。

```javascript
function Menu({ menu }) {
  switch (menu) {
    case 1:
      return <menu1 />;
    case 2:
      return <menu2 />;
    case 3:
      return <menu3 />;
    default:
      return null;
  }
}
```

**注意：**必须为 switch case 运算符使用默认值，因为在 React 中，组件始终需要返回一个元素或 null。

#### 1.5 枚举

在 JavaScript 中，当对象用作键值对的映射时，它可以用作枚举：

```javascript

const MENU = {
  menu1: <menu1 />,
  menu2: <menu2 />,
  default: <Default />
};
function menuState({ state }) {
  return <div>{MENU[state]}</div>;
}
```

可以看到，与 switch case 运算符相比，它更具可读性，减少了代码量。

## 二、注意事项

#### 2.1 页面渲染"0"

来看一个常见的渲染示例，当数组中存在元素时才渲染内容：

```javascript
{list.length && <List data={list}>}
```

预想的结果是，数组存在元素时渲染内容，不存在元素时什么都不渲染。但是，页面上得到了 “0”。这是因为在使用与运算符时，一个假的左侧值（如 0）会立即返回。在js中，布尔运算法不会将其结果转化为布尔值。所以，React 将得到的值放入DOM中，与 false 不同的是，0 是一个有效的 React 节点，所以最终会渲染成0。

**解决方案：**

```javascript
list.length > 0 && <List data={list}>
!!list.length && <List data={list}>
Boolean(list.length) && <List data={list}>
// 或者三元表达式
list.length > 0 ? <List data={list}> : null
```

#### 2.2 优先级

运算符（&&）比运算符（||）具有更高的优先级。所以，要格外小心使用包含与运算符的 JSX 条件：

```javascript
list.length || user.status && <Success />
// 上面的写法相当于
list.length || （user.status && <Success /> ） 
// 更改后
（list.length || user.status） && <Success />
```

#### 2.3 嵌套三元表达式

三元表达式适合在两个JSX之间进行切换，避免超过两个项目，代码就会变得糟糕

#### 2.4 重新挂载还是更新？

用三元表达式编写的 JSX 感觉就像是完全独立的代码：

```javascript
{hasItem ? <Item id={1} /> : <Item id={2} />}
```

当 `hasItem` 改变时会发生什么？我的猜测是 `<Item id={1} />` 卸载，然后 `<Item id={2} />` 安装，因为这里写了 2 个单独的 JSX 标签。然而，React 并不知道也不关心我们写了什么，它所看到的只是 `Item` 元素在同一个位置，所以它保持挂载的实例，更新 props。上面的代码等价于 `<Item id={hasItem ? 1：2} />`。

**注意：** 如果三元表达式包含的是不同的组件，如 `{hasItem ? <Item1 /> : <Item2 />}`，hasItem改变时，React 会重新挂载，因为 Item1 无法更新为 Item2。