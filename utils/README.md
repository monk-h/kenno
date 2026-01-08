# JPG转SVG工具类使用说明

## 概述

这个工具类可以将JPG图片转换为SVG格式。转换后的SVG文件会将原始JPG图片以base64编码的方式嵌入到SVG中。

## 文件说明

- `jpgToSvg.js` - 基础版本的工具类
- `jpgToSvgAdvanced.js` - 高级版本（支持使用sharp库获取精确图片尺寸）
- `convertLogo.js` - 转换logo.jpg的便捷脚本

## 使用方法

### 方法1：使用命令行脚本

```bash
npm run convert:logo
```

或者直接运行：

```bash
node utils/convertLogo.js
```

这会将 `public/logo.jpg` 转换为 `public/logo-converted.svg`

### 方法2：在代码中使用工具类

```javascript
import JpgToSvgConverter from './utils/jpgToSvg.js'

// 转换单个文件
await JpgToSvgConverter.convert(
  'path/to/input.jpg',
  'path/to/output.svg',
  {
    width: 200,      // 可选：SVG宽度
    height: 200,     // 可选：SVG高度
    viewBox: '0 0 200 200'  // 可选：自定义viewBox
  }
)

// 批量转换
await JpgToSvgConverter.convertBatch(
  ['image1.jpg', 'image2.jpg'],
  'output/directory',
  { width: 200, height: 200 }
)
```

### 方法3：使用高级版本（推荐）

如果需要获取精确的图片尺寸，可以使用高级版本：

```javascript
import JpgToSvgConverterAdvanced from './utils/jpgToSvgAdvanced.js'

await JpgToSvgConverterAdvanced.convert(
  'path/to/input.jpg',
  'path/to/output.svg',
  {
    // 如果不指定width和height，会自动检测图片尺寸
    preserveAspectRatio: true  // 保持宽高比
  }
)
```

**注意**：高级版本会尝试使用 `sharp` 库获取精确尺寸。如果未安装sharp，会回退到基础方法。

安装sharp（可选）：

```bash
npm install sharp
```

## API文档

### JpgToSvgConverter.convert(inputPath, outputPath, options)

将JPG文件转换为SVG格式。

**参数：**
- `inputPath` (string) - 输入的JPG文件路径
- `outputPath` (string, 可选) - 输出的SVG文件路径。如果不提供，只返回SVG内容字符串
- `options` (Object, 可选) - 配置选项
  - `width` (number) - SVG宽度
  - `height` (number) - SVG高度
  - `viewBox` (string) - 自定义viewBox

**返回：** Promise<string> - SVG内容字符串

### JpgToSvgConverter.convertBatch(inputPaths, outputDir, options)

批量转换多个JPG文件。

**参数：**
- `inputPaths` (Array<string>) - 输入的JPG文件路径数组
- `outputDir` (string) - 输出目录
- `options` (Object, 可选) - 配置选项（同上）

**返回：** Promise<Array<string>> - 生成的SVG文件路径数组

## 示例

### 示例1：转换logo

```javascript
import JpgToSvgConverter from './utils/jpgToSvg.js'

await JpgToSvgConverter.convert(
  './public/logo.jpg',
  './public/logo.svg',
  { width: 200, height: 200 }
)
```

### 示例2：批量转换

```javascript
import JpgToSvgConverter from './utils/jpgToSvg.js'

const files = [
  './images/logo1.jpg',
  './images/logo2.jpg',
  './images/logo3.jpg'
]

await JpgToSvgConverter.convertBatch(files, './output', {
  width: 300,
  height: 300
})
```

## 注意事项

1. **文件大小**：转换后的SVG文件会包含base64编码的图片，文件大小会比原始JPG稍大（约增加33%）
2. **图片质量**：SVG中嵌入的是原始JPG图片，不会改变图片质量
3. **浏览器兼容性**：现代浏览器都支持SVG中嵌入base64图片
4. **性能**：对于大图片，建议使用图片优化工具先压缩JPG，再转换为SVG

## 高级功能

如果需要将位图转换为真正的矢量路径（而不是嵌入图片），需要使用专业的图像追踪工具，如：
- [Potrace](http://potrace.sourceforge.net/)
- [AutoTrace](http://autotrace.sourceforge.net/)
- 在线工具如 [Vectorizer.io](https://vectorizer.io/)

